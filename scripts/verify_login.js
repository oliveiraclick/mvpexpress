import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://edhbnrywslqerdzankcx.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVkaGJucnl3c2xxZXJkemFua2N4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU0Njg4NjUsImV4cCI6MjA4MTA0NDg2NX0.ZF21seONjLDFVFo3B2OrDF8lSZr4Wpr1lNmHYzzTFeA';
const supabase = createClient(supabaseUrl, supabaseKey);

async function verifyLogin() {
    const { data, error } = await supabase.auth.signInWithPassword({
        email: 'denyscoborges@gmail.com',
        password: 'Vendas@123',
    });

    if (error) {
        console.error('Login Failed:', error.message);
    } else {
        console.log('Login Successful! Session created for user:', data.user.email);
        console.log('Access Token:', data.session.access_token ? 'Present' : 'Missing');
    }
}

verifyLogin();
