# Cloudflare Edge Security Configuration

## DNS Setup
- Set proxied (orange cloud) on your A/AAAA/CNAME records
- Enable **DNSSEC** in Cloudflare Dashboard > DNS

## WAF (Web Application Firewall)
Go to **Security > WAF** and create the following custom rules:

### Rule 1: Block malicious bots & scanners
```
Expression: (http.user_agent contains "bot" and not http.user_agent contains "Googlebot" and not http.user_agent contains "Bingbot")
Action: Block
```

### Rule 2: Rate limit API endpoint
```
Expression: (http.request.uri.path contains "/api/contact/submit")
Action: Block
Rate limit: 10 requests per 15 minutes
```

### Rule 3: Geo-block (optional – restrict to target regions)
```
Expression: (ip.geoip.country ne "US" and ip.geoip.country ne "CA" and ip.geoip.country ne "GB" and ip.geoip.country ne "DE" and ip.geoip.country ne "FR")
Action: Block
```

### Rule 4: Block SQLi & XSS attempts
Enable Cloudflare's managed rulesets:
- **Cloudflare OWASP Core Ruleset** → set to `Block` (paranoia level 3)
- **Cloudflare Managed Ruleset** → set to `Block`

## DDoS Protection
- Keep **DDoS** set to `High` (default under Security > DDoS)
- Enable **Bot Fight Mode** (Security > Bots)

## SSL/TLS
- Set **SSL/TLS encryption mode** to `Full (strict)`
- Enable **Always Use HTTPS**
- Enable **HSTS** with:
  - Max Age: 12 months
  - Include subdomains: On
  - Preload: On

## Caching
- Set **Cache Level** to `Standard`
- Enable **Brotli** compression
- Enable **Auto Minify** for HTML, CSS, JS
