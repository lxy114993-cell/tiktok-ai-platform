-- ============================================================================
-- TikTok AI 内容生成平台 - PostgreSQL 数据库建表脚本
-- ============================================================================

-- 启用 UUID 扩展
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================================
-- 1. 用户资料表 profiles
-- ============================================================================
CREATE TABLE IF NOT EXISTS profiles (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    email       text UNIQUE NOT NULL,
    nickname    text,
    avatar_url  text,
    created_at  timestamptz DEFAULT now()
);

COMMENT ON TABLE profiles IS '用户资料';
COMMENT ON COLUMN profiles.id IS '用户唯一标识';
COMMENT ON COLUMN profiles.email IS '邮箱（唯一）';
COMMENT ON COLUMN profiles.nickname IS '昵称';
COMMENT ON COLUMN profiles.avatar_url IS '头像 URL';
COMMENT ON COLUMN profiles.created_at IS '注册时间';

-- ============================================================================
-- 2. 积分账户表 credit_accounts
-- ============================================================================
CREATE TABLE IF NOT EXISTS credit_accounts (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id     uuid UNIQUE NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    balance     int DEFAULT 0,
    created_at  timestamptz DEFAULT now()
);

COMMENT ON TABLE credit_accounts IS '积分账户';
COMMENT ON COLUMN credit_accounts.user_id IS '用户 ID（唯一，一人一账户）';
COMMENT ON COLUMN credit_accounts.balance IS '当前积分余额';

-- ============================================================================
-- 3. 积分交易明细表 credit_transactions
-- ============================================================================
CREATE TABLE IF NOT EXISTS credit_transactions (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id     uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    amount      int NOT NULL,
    type        text NOT NULL CHECK (type IN ('consume', 'recharge', 'bonus')),
    description text,
    created_at  timestamptz DEFAULT now()
);

COMMENT ON TABLE credit_transactions IS '积分交易明细';
COMMENT ON COLUMN credit_transactions.amount IS '变动数量（正数增加，负数扣除）';
COMMENT ON COLUMN credit_transactions.type IS '类型：consume-消费, recharge-充值, bonus-奖励';

-- ============================================================================
-- 4. 图片生成记录表 image_generations
-- ============================================================================
CREATE TABLE IF NOT EXISTS image_generations (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id     uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    prompt      text NOT NULL,
    image_url   text,
    size        text DEFAULT '512x512',
    credits_cost int DEFAULT 2,
    created_at  timestamptz DEFAULT now()
);

COMMENT ON TABLE image_generations IS '图片生成记录';
COMMENT ON COLUMN image_generations.credits_cost IS '消耗积分数（普通：2，高清：5）';

-- ============================================================================
-- 5. 视频生成记录表 video_generations
-- ============================================================================
CREATE TABLE IF NOT EXISTS video_generations (
    id                    uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id               uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    prompt                text NOT NULL,
    reference_image_url   text,
    video_url             text,
    status                text DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed')),
    credits_cost          int DEFAULT 30,
    created_at            timestamptz DEFAULT now(),
    completed_at          timestamptz
);

COMMENT ON TABLE video_generations IS '视频生成记录';
COMMENT ON COLUMN video_generations.reference_image_url IS '图生视频的参考图片（文生视频为 NULL）';
COMMENT ON COLUMN video_generations.status IS '状态：pending-排队中, processing-生成中, completed-完成, failed-失败';
COMMENT ON COLUMN video_generations.credits_cost IS '消耗积分数（文生视频：30，图生视频：40）';
COMMENT ON COLUMN video_generations.completed_at IS '完成时间';

-- ============================================================================
-- 6. 支付订单表 payment_orders
-- ============================================================================
CREATE TABLE IF NOT EXISTS payment_orders (
    id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id           uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    amount            decimal(10,2) NOT NULL,
    credits           int NOT NULL,
    stripe_session_id text,
    status            text DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'refunded')),
    created_at        timestamptz DEFAULT now()
);

COMMENT ON TABLE payment_orders IS '支付订单';
COMMENT ON COLUMN payment_orders.amount IS '支付金额（美元）';
COMMENT ON COLUMN payment_orders.credits IS '购买的积分数';
COMMENT ON COLUMN payment_orders.stripe_session_id IS 'Stripe 支付会话 ID';
COMMENT ON COLUMN payment_orders.status IS '订单状态';

-- ============================================================================
-- 7. 索引
-- ============================================================================

-- profiles
CREATE INDEX IF NOT EXISTS idx_profiles_email ON profiles(email);

-- credit_accounts
CREATE INDEX IF NOT EXISTS idx_credit_accounts_user_id ON credit_accounts(user_id);

-- credit_transactions
CREATE INDEX IF NOT EXISTS idx_credit_transactions_user_id ON credit_transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_credit_transactions_created_at ON credit_transactions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_credit_transactions_type ON credit_transactions(type);

-- image_generations
CREATE INDEX IF NOT EXISTS idx_image_generations_user_id ON image_generations(user_id);
CREATE INDEX IF NOT EXISTS idx_image_generations_created_at ON image_generations(created_at DESC);

-- video_generations
CREATE INDEX IF NOT EXISTS idx_video_generations_user_id ON video_generations(user_id);
CREATE INDEX IF NOT EXISTS idx_video_generations_status ON video_generations(status);
CREATE INDEX IF NOT EXISTS idx_video_generations_created_at ON video_generations(created_at DESC);

-- payment_orders
CREATE INDEX IF NOT EXISTS idx_payment_orders_user_id ON payment_orders(user_id);
CREATE INDEX IF NOT EXISTS idx_payment_orders_status ON payment_orders(status);
CREATE INDEX IF NOT EXISTS idx_payment_orders_stripe_session_id ON payment_orders(stripe_session_id);

-- ============================================================================
-- 8. 自动创建积分账户的 Trigger
-- 用户注册时自动创建积分账户，并赠送 20 积分
-- ============================================================================

CREATE OR REPLACE FUNCTION auto_create_credit_account()
RETURNS TRIGGER AS $$
DECLARE
    account_id uuid;
BEGIN
    -- 创建积分账户
    INSERT INTO credit_accounts (user_id, balance)
    VALUES (NEW.id, 20)
    RETURNING id INTO account_id;

    -- 记录注册赠送积分交易
    INSERT INTO credit_transactions (user_id, amount, type, description)
    VALUES (NEW.id, 20, 'bonus', '注册赠送 20 积分');

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 创建触发器
DROP TRIGGER IF EXISTS trg_auto_create_credit_account ON profiles;
CREATE TRIGGER trg_auto_create_credit_account
    AFTER INSERT ON profiles
    FOR EACH ROW
    EXECUTE FUNCTION auto_create_credit_account();

-- ============================================================================
-- 9. Row Level Security (RLS) 策略
-- ============================================================================

-- 启用 RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE credit_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE credit_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE image_generations ENABLE ROW LEVEL SECURITY;
ALTER TABLE video_generations ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment_orders ENABLE ROW LEVEL SECURITY;

-- profiles: 用户只能查看和更新自己的资料
DROP POLICY IF EXISTS "profiles_select_own" ON profiles;
CREATE POLICY profiles_select_own ON profiles
    FOR SELECT
    USING (id = auth.uid());

DROP POLICY IF EXISTS "profiles_update_own" ON profiles;
CREATE POLICY profiles_update_own ON profiles
    FOR UPDATE
    USING (id = auth.uid())
    WITH CHECK (id = auth.uid());

-- credit_accounts: 用户只能查看自己的积分账户
DROP POLICY IF EXISTS "credit_accounts_select_own" ON credit_accounts;
CREATE POLICY credit_accounts_select_own ON credit_accounts
    FOR SELECT
    USING (user_id = auth.uid());

-- credit_transactions: 用户只能查看自己的交易记录
DROP POLICY IF EXISTS "credit_transactions_select_own" ON credit_transactions;
CREATE POLICY credit_transactions_select_own ON credit_transactions
    FOR SELECT
    USING (user_id = auth.uid());

-- image_generations: 用户只能查看/创建自己的图片生成记录
DROP POLICY IF EXISTS "image_generations_select_own" ON image_generations;
CREATE POLICY image_generations_select_own ON image_generations
    FOR SELECT
    USING (user_id = auth.uid());

DROP POLICY IF EXISTS "image_generations_insert_own" ON image_generations;
CREATE POLICY image_generations_insert_own ON image_generations
    FOR INSERT
    WITH CHECK (user_id = auth.uid());

-- video_generations: 用户只能查看/创建自己的视频生成记录
DROP POLICY IF EXISTS "video_generations_select_own" ON video_generations;
CREATE POLICY video_generations_select_own ON video_generations
    FOR SELECT
    USING (user_id = auth.uid());

DROP POLICY IF EXISTS "video_generations_insert_own" ON video_generations;
CREATE POLICY video_generations_insert_own ON video_generations
    FOR INSERT
    WITH CHECK (user_id = auth.uid());

-- payment_orders: 用户只能查看自己的支付订单
DROP POLICY IF EXISTS "payment_orders_select_own" ON payment_orders;
CREATE POLICY payment_orders_select_own ON payment_orders
    FOR SELECT
    USING (user_id = auth.uid());

-- ============================================================================
-- 10. 积分消费检查函数（可选，供应用层调用）
-- ============================================================================

CREATE OR REPLACE FUNCTION deduct_credits(
    p_user_id uuid,
    p_amount int,
    p_type text,
    p_description text
) RETURNS boolean AS $$
DECLARE
    current_balance int;
BEGIN
    -- 获取当前余额
    SELECT balance INTO current_balance
    FROM credit_accounts
    WHERE user_id = p_user_id
    FOR UPDATE;  -- 行锁防止并发扣减

    IF current_balance IS NULL THEN
        RETURN false;  -- 账户不存在
    END IF;

    IF current_balance < p_amount THEN
        RETURN false;  -- 积分不足
    END IF;

    -- 扣减积分
    UPDATE credit_accounts
    SET balance = balance - p_amount
    WHERE user_id = p_user_id;

    -- 记录交易
    INSERT INTO credit_transactions (user_id, amount, type, description)
    VALUES (p_user_id, -p_amount, p_type, p_description);

    RETURN true;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

COMMENT ON FUNCTION deduct_credits IS '扣除用户积分（带并发安全的行锁），成功返回 true，失败（余额不足/账户不存在）返回 false';
