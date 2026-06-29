#!/bin/bash
# Batch insert questions using mysql CLI

HOST="gateway03.us-east-1.prod.aws.tidbcloud.com"
PORT="4000"
USER="3WDHskPL2zMjgDg.root"
DB="athKxnRzr23ZuANMqu7Ap8"

# Read password from stdin
read -s -p "Enter database password: " PASS
echo ""

SQL_FILE="/home/ubuntu/schrool-platform/scripts/batch-insert.sql"

echo "Inserting questions from $SQL_FILE..."

# Execute the SQL file
mysql --host="$HOST" --port="$PORT" --user="$USER" --password="$PASS" --database="$DB" --ssl-mode=REQUIRED < "$SQL_FILE"

if [ $? -eq 0 ]; then
    echo "Successfully inserted all questions!"
else
    echo "Error inserting questions"
fi

# Verify count
echo "Verifying exercise count..."
mysql --host="$HOST" --port="$PORT" --user="$USER" --password="$PASS" --database="$DB" --ssl-mode=REQUIRED -e "SELECT COUNT(*) as total FROM exercises; SELECT lessonId, COUNT(*) as count FROM exercises GROUP BY lessonId ORDER BY lessonId;"
