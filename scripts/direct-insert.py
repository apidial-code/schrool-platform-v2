#!/usr/bin/env python3
"""
Direct batch insert of questions using mysql CLI.
Reads connection info from drizzle.config.ts
"""

import json
import subprocess
import os
import re

# Read the SQL file
sql_file = '/home/ubuntu/schrool-platform/scripts/batch-insert.sql'
with open(sql_file, 'r') as f:
    sql_statements = f.read().strip().split('\n')

print(f"Total SQL statements to execute: {len(sql_statements)}")

# Read database URL from drizzle config
config_file = '/home/ubuntu/schrool-platform/drizzle.config.ts'
with open(config_file, 'r') as f:
    config_content = f.read()

# Extract the database URL pattern
# Looking for: url: process.env.DATABASE_URL
# We need to get it from the environment

# Try to read from .env file directly
env_file = '/home/ubuntu/schrool-platform/.env'
db_url = None
try:
    with open(env_file, 'r') as f:
        for line in f:
            if line.startswith('DATABASE_URL='):
                db_url = line.strip().split('=', 1)[1]
                # Remove quotes if present
                db_url = db_url.strip('"').strip("'")
                break
except:
    pass

if not db_url:
    print("Could not find DATABASE_URL")
    exit(1)

# Parse the URL
# Format: mysql://user:password@host:port/database
match = re.match(r'mysql://([^:]+):([^@]+)@([^:]+):(\d+)/(.+)', db_url)
if not match:
    print(f"Could not parse DATABASE_URL")
    exit(1)

user, password, host, port, database = match.groups()
print(f"Connecting to {host}:{port}/{database} as {user}")

# Execute each SQL statement
success = 0
errors = 0

for i, sql in enumerate(sql_statements):
    if not sql.strip():
        continue
    
    # Write SQL to temp file to avoid escaping issues
    temp_sql = '/tmp/temp_insert.sql'
    with open(temp_sql, 'w') as f:
        f.write(sql)
    
    cmd = [
        'mysql',
        f'--host={host}',
        f'--port={port}',
        f'--user={user}',
        f'--password={password}',
        f'--database={database}',
        '--ssl-mode=REQUIRED',
        '-e', f'source {temp_sql}'
    ]
    
    try:
        result = subprocess.run(cmd, capture_output=True, text=True, timeout=60)
        if result.returncode == 0:
            success += 1
            print(f"Batch {i+1}/{len(sql_statements)} inserted successfully")
        else:
            errors += 1
            print(f"Batch {i+1} error: {result.stderr[:100]}")
    except Exception as e:
        errors += 1
        print(f"Batch {i+1} exception: {str(e)[:100]}")

print(f"\nCompleted: {success} successful, {errors} errors")

# Clean up
os.remove('/tmp/temp_insert.sql')
