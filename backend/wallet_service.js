/**
 * Mindfully Yours: Wallet Service (Node.js/Supabase)
 * Handles Top-ups, Consumption, and Refunds
 */

import { createClient } from '@supabase/supabase-js';

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

/**
 * 1. TOP-UP WALLET
 * Triggered after a successful Stripe payment for a coin bundle.
 */
export async function topUpWallet(userId, amount, stripeTransactionId) {
  const { data, error } = await supabase.rpc('handle_top_up', {
    target_user_id: userId,
    topup_amount: amount,
    desc: `Stripe Ref: ${stripeTransactionId}`
  });
  
  if (error) throw new Error(`Top-up failed: ${error.message}`);
  return data;
}

/**
 * 2. UNLOCK CONTENT (CONSUME COINS)
 * Deducts 1 coin and grants permanent access.
 */
export async function unlockContent(userId, contentId) {
  // We use a transaction (RPC) to ensure atomicity
  const { data, error } = await supabase.rpc('process_unlock', {
    p_user_id: userId,
    p_content_id: contentId
  });

  if (error) throw new Error(`Unlock failed: ${error.message}`);
  return { success: true, message: 'Content unlocked successfully' };
}

/**
 * 3. PROCESS REFUND
 * Reverts a spend transaction. (Admin only)
 */
export async function refundTransaction(transactionId) {
  const { data: tx, error: txError } = await supabase
    .from('transactions')
    .select('*')
    .eq('id', transactionId)
    .single();

  if (txError || !tx || tx.type !== 'spend') {
    throw new Error('Invalid transaction for refund.');
  }

  // 1. Give coins back to user
  // 2. Remove entry from content_access
  // 3. Log the refund transaction
  const { data, error } = await supabase.rpc('process_refund', {
    p_transaction_id: transactionId
  });

  if (error) throw new Error(`Refund failed: ${error.message}`);
  return { success: true, amount_refunded: Math.abs(tx.amount) };
}

/**
 * 4. MONITOR CONSUMPTION
 * Fetches transaction history for a user.
 */
export async function getTransactionHistory(userId) {
  const { data, error } = await supabase
    .from('transactions')
    .select('*, content(title, region)')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return data;
}
