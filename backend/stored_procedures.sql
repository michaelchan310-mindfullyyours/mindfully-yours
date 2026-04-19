-- Atomic Functions (Stored Procedures) for Mindful Coins
-- To be executed in the Supabase SQL Editor

-- 1. Handle Top Up
CREATE OR REPLACE FUNCTION handle_top_up(target_user_id UUID, topup_amount INTEGER, p_description TEXT)
RETURNS void AS $$
BEGIN
  -- Update Balance
  UPDATE profiles 
  SET coin_balance = coin_balance + topup_amount 
  WHERE id = target_user_id;

  -- Log Transaction
  INSERT INTO transactions (user_id, amount, type, description)
  VALUES (target_user_id, topup_amount, 'topup', p_description);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 2. Process Content Unlock
CREATE OR REPLACE FUNCTION process_unlock(p_user_id UUID, p_content_id UUID)
RETURNS void AS $$
DECLARE
  v_price INTEGER;
  v_balance INTEGER;
BEGIN
  -- Get Price and Check Balance
  SELECT price_in_coins INTO v_price FROM content WHERE id = p_content_id;
  SELECT coin_balance INTO v_balance FROM profiles WHERE id = p_user_id;

  IF v_balance < v_price THEN
    RAISE EXCEPTION 'Insufficient Mindful Coins';
  END IF;

  -- Deduct Coins
  UPDATE profiles SET coin_balance = coin_balance - v_price WHERE id = p_user_id;

  -- Log Transaction
  INSERT INTO transactions (user_id, amount, type, content_id, description)
  VALUES (p_user_id, -v_price, 'spend', p_content_id, 'Content Unlock');

  -- Grant Access
  INSERT INTO content_access (user_id, content_id)
  VALUES (p_user_id, p_content_id)
  ON CONFLICT (user_id, content_id) DO NOTHING;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 3. Process Refund
CREATE OR REPLACE FUNCTION process_refund(p_transaction_id UUID)
RETURNS void AS $$
DECLARE
  v_user_id UUID;
  v_content_id UUID;
  v_amount INTEGER;
BEGIN
  -- Get Transaction Details
  SELECT user_id, content_id, amount INTO v_user_id, v_content_id, v_amount 
  FROM transactions WHERE id = p_transaction_id;

  -- Give Coins Back (amount was negative in spend)
  UPDATE profiles SET coin_balance = coin_balance + ABS(v_amount) WHERE id = v_user_id;

  -- Remove Access
  DELETE FROM content_access WHERE user_id = v_user_id AND content_id = v_content_id;

  -- Log Refund
  INSERT INTO transactions (user_id, amount, type, content_id, description)
  VALUES (v_user_id, ABS(v_amount), 'refund', v_content_id, 'Admin Refund');
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
