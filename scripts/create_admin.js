import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://edhbnrywslqerdzankcx.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVkaGJucnl3c2xxZXJkemFua2N4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU0Njg4NjUsImV4cCI6MjA4MTA0NDg2NX0.ZF21seONjLDFVFo3B2OrDF8lSZr4Wpr1lNmHYzzTFeA';
const supabase = createClient(supabaseUrl, supabaseKey);

async function createAdmin() {
    const { data, error } = await supabase.auth.signUp({
        email: 'denyscoborges@gmail.com',
        password: 'Vendas@123',
    });

    if (error) {
        console.error('Error creating user:', error);
    } else {
        console.log('User created successfully:', data);
    }
}

createAdmin();
