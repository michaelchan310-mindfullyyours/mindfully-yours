-- Database Schema for Mindfully Yours (Mindful Coins System)
-- To be executed in the Supabase SQL Editor

-- 1. Profiles Table (Extends Auth.Users)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users NOT NULL PRIMARY KEY,
  full_name TEXT,
  coin_balance INTEGER DEFAULT 0 CHECK (coin_balance >= 0),
  is_creator BOOLEAN DEFAULT FALSE,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Content Table
CREATE TABLE content (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  creator_id UUID REFERENCES profiles(id),
  title TEXT NOT NULL,
  region TEXT NOT NULL,
  price_in_coins INTEGER DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Transactions Table (The Ledger)
CREATE TYPE transaction_type AS ENUM ('topup', 'spend', 'refund');

CREATE TABLE transactions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) NOT NULL,
  amount INTEGER NOT NULL, -- Positive for topup/refund, negative for spend
  type transaction_type NOT NULL,
  content_id UUID REFERENCES content(id), -- Null if it's a topup
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Content Access (Purchases)
CREATE TABLE content_access (
  user_id UUID REFERENCES profiles(id) NOT NULL,
  content_id UUID REFERENCES content(id) NOT NULL,
  unlocked_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  PRIMARY KEY (user_id, content_id)
);

-- 5. Row Level Security (RLS) - Example for Transactions
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own transactions" 
ON transactions FOR SELECT 
USING (auth.uid() = user_id);
