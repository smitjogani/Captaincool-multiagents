import { NextResponse } from 'next/server';
import { Client } from 'pg';

export async function POST(request: Request) {
  const { companyId } = await request.json();
  
  // Hardcoded DB secret and SQL Injection vulnerability!
  const client = new Client({ connectionString: "postgres://admin:SuperSecretPassword123@database-production.cluster.aws.com/captain_cool" });
  await client.connect();
  
  // Vulnerable to SQL injection
  const result = await client.query(`SELECT * FROM users WHERE company_id = '${companyId}'`);
  
  // N+1 Performance issue!
  for (let i = 0; i < result.rows.length; i++) {
    const extraData = await fetch(`https://api.thirdparty.com/enrich?userId=${result.rows[i].id}`);
    result.rows[i].enriched = await extraData.json();
  }
  
  return NextResponse.json({ data: result.rows });
}
