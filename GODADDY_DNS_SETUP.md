# GoDaddy DNS Setup for schrool.com → Heroku

## DNS Records to Configure

### Record 1: Root Domain (schrool.com)
- **Type:** CNAME
- **Name:** @ (or leave blank for root domain)
- **Value:** `shaped-tick-0xo18ou9iyei9jz28k5k579j.herokudns.com`
- **TTL:** 600 seconds (or default)

### Record 2: WWW Subdomain (www.schrool.com)
- **Type:** CNAME
- **Name:** www
- **Value:** `acute-swordfish-57wq6cybqvl096phrw9uijgo.herokudns.com`
- **TTL:** 600 seconds (or default)

## Step-by-Step Instructions

1. **Navigate to your GoDaddy account**
   - Go to https://dcc.godaddy.com/domains
   - Find schrool.com in your domain list
   - Click on the domain name

2. **Access DNS Management**
   - Look for "DNS" or "Manage DNS" button
   - Click to open DNS settings

3. **Delete Old Records (if any)**
   - Look for existing A records or CNAME records pointing to old servers
   - Delete any A records for @ (root)
   - Delete any CNAME records for @ or www that point elsewhere

4. **Add New CNAME Records**
   
   **For Root Domain:**
   - Click "Add" or "Add Record"
   - Type: CNAME
   - Name: @ (or leave blank)
   - Value: `shaped-tick-0xo18ou9iyei9jz28k5k579j.herokudns.com`
   - Save

   **For WWW:**
   - Click "Add" or "Add Record"
   - Type: CNAME
   - Name: www
   - Value: `acute-swordfish-57wq6cybqvl096phrw9uijgo.herokudns.com`
   - Save

5. **Wait for DNS Propagation**
   - Changes can take 10 minutes to 48 hours
   - Usually works within 10-30 minutes
   - Test by visiting https://schrool.com

## After DNS is Working

Update GitHub OAuth app callback URL to:
- Homepage: `https://schrool.com`
- Callback: `https://schrool.com/api/oauth/callback`

## Verification

Test that DNS is working:
```bash
nslookup schrool.com
nslookup www.schrool.com
```

Both should point to Heroku DNS targets.

## Troubleshooting

- If GoDaddy doesn't allow CNAME for root (@), use these A records instead:
  - Type: A
  - Name: @
  - Value: Contact Heroku support for IP addresses (not recommended, use CNAME if possible)

- If you see "CNAME Flattening" option in GoDaddy, enable it for the root domain
