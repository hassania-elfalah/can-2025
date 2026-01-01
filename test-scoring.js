
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error('Missing env vars');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function testScoring() {
    console.log('--- DIAGNOSTIC SCORING ---');

    // 1. Check Matches
    const { data: matches, error: mError } = await supabase
        .from('matches')
        .select('match_key, status, home_score, away_score')
        .eq('status', 'finished');

    if (mError) {
        console.error('Error fetching matches:', mError);
        return;
    }

    console.log('Finished Matches Found:', matches?.length || 0);
    matches?.forEach(m => console.log(` - ${m.match_key}: ${m.home_score}-${m.away_score}`));

    // 2. Run Calculation
    console.log('\nRunning calculate_user_points()...');
    const { data: rpcResult, error: rpcError } = await supabase.rpc('calculate_user_points');

    if (rpcError) {
        console.error('RPC Error:', rpcError);
        // If it fails with 'Permission Denied', it means we need to grant EXECUTE to 'anon'
        console.log('\nTIP: Run this in SQL Editor: GRANT EXECUTE ON FUNCTION public.calculate_user_points() TO anon;');
    } else {
        console.log('RPC Result:', rpcResult);
    }

    // 3. Check Predictions
    const { data: preds, error: pError } = await supabase
        .from('predictions')
        .select('user_id, score')
        .order('score', { ascending: false })
        .limit(5);

    if (pError) {
        console.error('Error fetching leaderboard:', pError);
    } else {
        console.log('\nLeaderboard Sample:');
        preds?.forEach(p => console.log(` - User ${p.user_id.substring(0, 8)}: ${p.score} pts`));
    }
}

testScoring();
