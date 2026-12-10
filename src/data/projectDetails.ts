export interface ProjectDetail {
  id: string;
  title: string;
  subtitle: string;
  status: 'Production' | 'Open Source' | 'In Progress';
  date: string;
  company: string;
  liveUrl?: string;
  image: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  overview: string;
  challenges: { title: string; desc: string; solution: string }[];
  lessons: string[];
  screenshots: { url: string; caption: string }[];
  architecture: { layer: string; desc: string; color: string }[];
  apiExamples: { method: string; endpoint: string; desc: string; status: string; request: string; response: string }[];
  dbSchema: string;
}

export const projectDetails: Record<string, ProjectDetail> = {
  'api-gateway': {
    id: 'api-gateway',
    title: 'Distributed API Gateway',
    subtitle: 'High-performance gateway handling 2M+ daily requests with JWT auth, rate limiting, and circuit breakers',
    status: 'Production',
    date: 'March 2025',
    company: 'PT.Mega Mitra Mentari',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_121cefef1-1773946818247.png',
    tags: ['Spring Boot', 'Redis', 'PostgreSQL', 'Docker', 'AWS'],
    metrics: [
      { label: 'Daily Requests', value: '2M+' },
      { label: 'Latency (p99)', value: '45ms' },
      { label: 'Uptime', value: '99.97%' },
      { label: 'Error Rate', value: '<0.1%' },
    ],
    overview:
      'A production-grade API gateway built with Spring Boot Cloud Gateway that serves as the single entry point for all microservices. It handles authentication, rate limiting, circuit breaking, request/response transformation, and real-time analytics. The gateway processes over 2 million requests daily with sub-50ms latency at p99.',
    challenges: [
      {
        title: 'High Throughput with Low Latency',
        desc: 'Processing 2M+ daily requests while maintaining sub-50ms latency at p99 required careful optimization of the request pipeline.',
        solution: 'Implemented reactive programming with WebFlux, optimized Netty thread pools, used Redis for distributed rate limiting with sliding window algorithm, and cached JWT validation results.',
      },
      {
        title: 'Circuit Breaker Reliability',
        desc: 'Cascading failures when downstream services became unavailable could bring down the entire gateway.',
        solution: 'Integrated Resilience4j with configurable failure thresholds, fallback responses, and automatic recovery. Added bulkhead isolation per service to prevent resource exhaustion.',
      },
      {
        title: 'Distributed Tracing',
        desc: 'Debugging requests across 15+ microservices was nearly impossible without proper tracing infrastructure.',
        solution: 'Implemented OpenTelemetry with Spring Cloud Sleuth, exporting traces to Jaeger. Added correlation IDs propagated through all service calls for end-to-end visibility.',
      },
    ],
    lessons: [
      'Reactive pipelines require a different mental model — backpressure handling is critical at scale.',
      'Rate limiting algorithms matter: sliding window provides smoother traffic than fixed window.',
      'Circuit breakers need careful tuning — too sensitive causes false trips, too loose defeats the purpose.',
      'Invest in observability from day one: logs, metrics, and traces save weeks of debugging later.',
    ],
    screenshots: [
      { url: 'https://img.rocket.new/generatedImages/rocket_gen_img_121cefef1-1773946818247.png', caption: 'Gateway Dashboard — Real-time request analytics' },
      { url: 'https://img.rocket.new/generatedImages/rocket_gen_img_1d1e884c6-1778107610282.png', caption: 'Circuit Breaker Configuration' },
      { url: 'https://img.rocket.new/generatedImages/rocket_gen_img_176d5f03b-1774025936648.png', caption: 'Rate Limiting Rules Management' },
    ],
    architecture: [
      { layer: 'Client Layer', desc: 'Mobile apps, web frontends, and third-party integrations connect via HTTPS', color: '#3B82F6' },
      { layer: 'API Gateway', desc: 'Spring Cloud Gateway — routing, auth, rate limiting, circuit breaking, transformations', color: '#06B6D4' },
      { layer: 'Service Mesh', desc: 'Service-to-service communication with mTLS, load balancing, and retry logic', color: '#8B5CF6' },
      { layer: 'Core Services', desc: 'User Service, Order Service, Inventory Service, Payment Service — each independently deployable', color: '#22C55E' },
      { layer: 'Data Layer', desc: 'PostgreSQL (primary), Redis (cache/rate limit), Kafka (event streaming)', color: '#F59E0B' },
      { layer: 'Observability', desc: 'Prometheus metrics, Grafana dashboards, Jaeger tracing, ELK logging', color: '#EC4899' },
    ],
    apiExamples: [
      {
        method: 'GET',
        endpoint: '/api/v1/routes',
        desc: 'List all configured routes with their rate limit and auth policies',
        status: '200 OK',
        request: `GET /api/v1/routes
Authorization: Bearer eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...
Accept: application/json`,
        response: `{
  "routes": [
    {
      "id": "user-service",
      "path": "/api/users/**",
      "target": "http://user-service:8080",
      "rateLimit": { "requests": 1000, "window": "1m" },
      "auth": "JWT",
      "enabled": true
    },
    {
      "id": "order-service",
      "path": "/api/orders/**",
      "target": "http://order-service:8080",
      "rateLimit": { "requests": 500, "window": "1m" },
      "auth": "JWT",
      "enabled": true
    }
  ],
  "total": 15
}`,
      },
      {
        method: 'POST',
        endpoint: '/api/v1/auth/token',
        desc: 'Issue JWT access token with RS256 signing',
        status: '200 OK',
        request: `POST /api/v1/auth/token
Content-Type: application/x-www-form-urlencoded

grant_type=password&username=john.doe&password=secret123&scope=read write`,
        response: `{
  "access_token": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "Bearer",
  "expires_in": 3600,
  "refresh_token": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...",
  "scope": "read write"
}`,
      },
      {
        method: 'GET',
        endpoint: '/api/v1/analytics/realtime',
        desc: 'Real-time gateway metrics for dashboard',
        status: '200 OK',
        request: `GET /api/v1/analytics/realtime?window=5m
Authorization: Bearer eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...`,
        response: `{
  "requestsPerSecond": 247,
  "latency": { "p50": 12, "p95": 38, "p99": 45 },
  "errorRate": 0.03,
  "activeConnections": 1240,
  "topEndpoints": [
    { "path": "/api/users/profile", "count": 45230 },
    { "path": "/api/orders", "count": 38120 },
    { "path": "/api/products/search", "count": 29870 }
  ],
  "circuitBreakers": {
    "user-service": "CLOSED",
    "order-service": "CLOSED",
    "payment-service": "HALF_OPEN"
  }
}`,
      },
    ],
    dbSchema: `-- API Gateway Configuration Tables
-- Routes table stores all gateway routing rules
CREATE TABLE routes (
    id VARCHAR(100) PRIMARY KEY,
    path VARCHAR(500) NOT NULL UNIQUE,
    target_uri VARCHAR(500) NOT NULL,
    rate_limit_requests INTEGER DEFAULT 1000,
    rate_limit_window VARCHAR(20) DEFAULT '1m',
    auth_type VARCHAR(20) DEFAULT 'JWT',
    enabled BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Rate limit state stored in Redis for performance
-- Key: ratelimit:{route_id}:{client_ip}:{window_start}
-- Value: { "count": 42, "window_start": 1699999999, "ttl": 60 }

-- Request logging for analytics (partitioned by day)
CREATE TABLE request_logs (
    id BIGSERIAL PRIMARY KEY,
    route_id VARCHAR(100) REFERENCES routes(id),
    client_ip INET NOT NULL,
    method VARCHAR(10) NOT NULL,
    status_code INTEGER NOT NULL,
    latency_ms INTEGER NOT NULL,
    request_size_bytes INTEGER,
    response_size_bytes INTEGER,
    user_agent TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
) PARTITION BY RANGE (created_at);

-- Index for analytics queries
CREATE INDEX idx_request_logs_route_time ON request_logs (route_id, created_at DESC);
CREATE INDEX idx_request_logs_client_time ON request_logs (client_ip, created_at DESC);

-- Circuit breaker state (stored in Redis for speed)
-- Key: circuitbreaker:{service_name}
-- Value: { "state": "CLOSED", "failure_count": 0, "last_failure": null, "next_attempt": 1699999999 }`,
  },
  'auth-service': {
    id: 'auth-service',
    title: 'Microservices Auth Service',
    subtitle: 'OAuth2 + JWT authentication microservice with Spring Security, SSO, MFA, and audit logging',
    status: 'Open Source',
    date: 'January 2025',
    company: 'Personal Project',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_1d1e884c6-1778107610282.png',
    tags: ['Spring Boot', 'OAuth2', 'PostgreSQL', 'Docker', 'Redis'],
    metrics: [
      { label: 'Tokens Issued/Day', value: '500K+' },
      { label: 'Auth Latency (p99)', value: '12ms' },
      { label: 'MFA Adoption', value: '78%' },
      { label: 'Security Incidents', value: '0' },
    ],
    overview:
      'A standalone authentication microservice implementing OAuth2 Authorization Server with JWT token issuance. Supports multiple grant types (authorization code, client credentials, refresh token), multi-factor authentication (TOTP, SMS, email), single sign-on (SSO) via OIDC, and comprehensive audit logging for compliance.',
    challenges: [
      {
        title: 'Token Revocation at Scale',
        desc: 'JWT tokens are stateless, making revocation challenging without checking a database on every request.',
        solution: 'Implemented a two-tier approach: short-lived access tokens (15 min) with long-lived refresh tokens. Refresh tokens stored in Redis with instant revocation capability. Used Redis Bloom filter for O(1) blacklist checks on access tokens.',
      },
      {
        title: 'Multi-Tenant Isolation',
        desc: 'Different clients needed completely isolated user bases, branding, and authentication policies.',
        solution: 'Designed a tenant-aware architecture with tenant context resolved from subdomain or header. Each tenant has separate user tables, OAuth clients, MFA policies, and branding configuration. Row-level security policies enforce isolation at database level.',
      },
    ],
    lessons: [
      'OAuth2 spec is complex — use a well-tested library (Spring Authorization Server) rather than rolling your own.',
      'Token revocation strategies need to balance security (instant revocation) with performance (stateless JWT).',
      'Audit logging everything pays off during security reviews and compliance audits.',
      'MFA should be opt-out for admin accounts, opt-in for regular users to balance security and UX.',
    ],
    screenshots: [
      { url: 'https://img.rocket.new/generatedImages/rocket_gen_img_1d1e884c6-1778107610282.png', caption: 'Auth Service Dashboard — Token management and audit logs' },
      { url: 'https://img.rocket.new/generatedImages/rocket_gen_img_176d5f03b-1774025936648.png', caption: 'MFA Configuration UI' },
    ],
    architecture: [
      { layer: 'Auth Server', desc: 'Spring Authorization Server — OAuth2/OIDC endpoints, token issuance, JWK endpoint', color: '#3B82F6' },
      { layer: 'User Management', desc: 'User registration, profile, password reset, email verification, account linking', color: '#06B6D4' },
      { layer: 'MFA Providers', desc: 'TOTP (Google Authenticator), SMS (Twilio), Email, WebAuthn/FIDO2', color: '#8B5CF6' },
      { layer: 'Token Store', desc: 'Redis for refresh tokens, blacklist, sessions; PostgreSQL for users, clients, audit logs', color: '#22C55E' },
      { layer: 'Admin Console', desc: 'Tenant management, client registration, policy configuration, audit log viewer', color: '#F59E0B' },
    ],
    apiExamples: [
      {
        method: 'POST',
        endpoint: '/oauth2/authorize',
        desc: 'Initiate OAuth2 Authorization Code flow with PKCE',
        status: '302 Found',
        request: `GET /oauth2/authorize?
  response_type=code&
  client_id=web-app&
  redirect_uri=https://app.example.com/callback&
  scope=openid profile email&
  state=xyz123&
  code_challenge=E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM&
  code_challenge_method=S256`,
        response: `HTTP/1.1 302 Found
Location: https://auth.example.com/login?
  client_id=web-app&
  redirect_uri=https://app.example.com/callback&
  state=xyz123&
  code_challenge=E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM`,
      },
      {
        method: 'POST',
        endpoint: '/oauth2/token',
        desc: 'Exchange authorization code for tokens',
        status: '200 OK',
        request: `POST /oauth2/token
Content-Type: application/x-www-form-urlencoded
Authorization: Basic d2ViLWFwcDpzZWNyZXQ=

grant_type=authorization_code&
code=AUTH_CODE_FROM_CALLBACK&
redirect_uri=https://app.example.com/callback&
code_verifier=VERIFIER_USED_TO_GENERATE_CHALLENGE`,
        response: `{
  "access_token": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "Bearer",
  "expires_in": 900,
  "refresh_token": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...",
  "scope": "openid profile email",
  "id_token": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9..."
}`,
      },
    ],
    dbSchema: `-- Auth Service Schema
CREATE TABLE tenants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(200) NOT NULL,
    subdomain VARCHAR(100) UNIQUE,
    domain VARCHAR(200) UNIQUE,
    settings JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID REFERENCES tenants(id) ON DELETE CASCADE,
    email VARCHAR(320) NOT NULL,
    password_hash VARCHAR(255),
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    email_verified BOOLEAN DEFAULT false,
    mfa_enabled BOOLEAN DEFAULT false,
    mfa_method VARCHAR(20), -- 'totp', 'sms', 'email', 'webauthn'
    mfa_secret VARCHAR(255),
    status VARCHAR(20) DEFAULT 'active',
    last_login_at TIMESTAMPTZ,
    failed_login_attempts INTEGER DEFAULT 0,
    locked_until TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE (tenant_id, email)
);

CREATE TABLE oauth_clients (
    id VARCHAR(100) PRIMARY KEY,
    tenant_id UUID REFERENCES tenants(id) ON DELETE CASCADE,
    client_secret_hash VARCHAR(255),
    client_name VARCHAR(200) NOT NULL,
    redirect_uris TEXT[] NOT NULL,
    grant_types TEXT[] DEFAULT ARRAY['authorization_code', 'refresh_token'],
    scopes TEXT[] DEFAULT ARRAY['openid', 'profile', 'email'],
    require_pkce BOOLEAN DEFAULT true,
    access_token_ttl INTEGER DEFAULT 900,
    refresh_token_ttl INTEGER DEFAULT 2592000,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE refresh_tokens (
    token_hash VARCHAR(64) PRIMARY KEY, -- SHA256 of actual token
    client_id VARCHAR(100) REFERENCES oauth_clients(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    scopes TEXT[] NOT NULL,
    expires_at TIMESTAMPTZ NOT NULL,
    revoked_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE audit_logs (
    id BIGSERIAL PRIMARY KEY,
    tenant_id UUID REFERENCES tenants(id) ON DELETE SET NULL,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    event_type VARCHAR(100) NOT NULL, -- 'login', 'token_issued', 'mfa_challenge', 'password_change', etc.
    ip_address INET,
    user_agent TEXT,
    metadata JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_audit_logs_tenant_time ON audit_logs (tenant_id, created_at DESC);
CREATE INDEX idx_audit_logs_user_time ON audit_logs (user_id, created_at DESC);
CREATE INDEX idx_refresh_tokens_user ON refresh_tokens (user_id);
CREATE INDEX idx_refresh_tokens_expires ON refresh_tokens (expires_at) WHERE revoked_at IS NULL;`,
  },
  'incentive-engine': {
    id: 'incentive-engine',
    title: 'Incentive Engine Platform',
    subtitle: 'Scalable incentive management platform for calculating commissions, rewards, and performance-based incentives in real-time',
    status: 'Production',
    date: 'August 2024 – Present',
    company: 'PT IDEASIA',
    image: '/assets/images/images.png',
    tags: ['Spring Boot', 'Oracle', 'Redis', 'Kafka', 'Docker', 'AWS'],
    metrics: [
      { label: 'Rules Processed/Day', value: '5M+' },
      { label: 'Calculation Latency', value: '<100ms' },
      { label: 'Payout Accuracy', value: '99.99%' },
      { label: 'Active Campaigns', value: '200+' },
    ],
    overview:
      'A comprehensive incentive management platform built for enterprise sales organizations. It handles complex commission structures, multi-tier reward programs, real-time performance tracking, and automated payout processing. The platform supports configurable rule engines, campaign management, approval workflows, and detailed analytics dashboards.',
    challenges: [
      {
        title: 'Complex Rule Evaluation at Scale',
        desc: 'Business users define hundreds of incentive rules with nested conditions, tiered rates, and cross-product dependencies. Evaluating these in real-time for thousands of transactions was a performance challenge.',
        solution: 'Built a custom rule engine using the Rete algorithm for efficient pattern matching. Pre-compiled rules into decision trees. Used Redis for caching intermediate results and Kafka for async processing of bulk calculations.',
      },
      {
        title: 'Audit Trail for Financial Compliance',
        desc: 'Every calculation must be fully auditable for financial compliance — showing exactly which rules fired, what inputs were used, and what the output was.',
        solution: 'Implemented event sourcing for all calculations. Each rule evaluation emits a CalculationEvent with full context (inputs, matched conditions, computed values). Stored in PostgreSQL with partitioning by month. Added point-in-time query capability for audits.',
      },
      {
        title: 'Multi-Currency and Multi-Jurisdiction',
        desc: 'Global sales teams operate in different currencies and tax jurisdictions. Calculations must handle exchange rates, tax rules, and local regulations.',
        solution: 'Integrated with exchange rate APIs (daily snapshots stored). Built a jurisdiction-aware tax engine with configurable rules per country. Added currency conversion at calculation time with audit trail of rates used.',
      },
    ],
    lessons: [
      'Rule engines are deceptively simple — the hard part is making them auditable and performant simultaneously.',
      'Financial calculations demand decimal precision — never use floating point for money.',
      'Event sourcing adds complexity but pays off massively for audit requirements.',
      'Business users will push the rule engine to its limits — design for 10x the expected rule count.',
    ],
    screenshots: [
      { url: '/assets/images/images.png', caption: 'Incentive Engine Dashboard — Campaign overview and real-time metrics' },
      { url: 'https://img.rocket.new/generatedImages/rocket_gen_img_121cefef1-1773946818247.png', caption: 'Rule Builder UI — Visual rule composition' },
      { url: 'https://img.rocket.new/generatedImages/rocket_gen_img_1d1e884c6-1778107610282.png', caption: 'Payout Processing — Approval workflow and batch generation' },
    ],
    architecture: [
      { layer: 'Ingestion Layer', desc: 'Transaction events from CRM, ERP, POS systems via Kafka Connect and REST APIs', color: '#3B82F6' },
      { layer: 'Rule Engine', desc: 'Rete-based pattern matcher evaluating 500+ rules per transaction in <10ms', color: '#06B6D4' },
      { layer: 'Calculation Workers', desc: 'Horizontal scaling via Kafka consumer groups. Each worker processes partitioned transaction streams', color: '#8B5CF6' },
      { layer: 'State Store', desc: 'Redis for real-time counters, aggregates, and caches. Oracle for persistent calculation results', color: '#22C55E' },
      { layer: 'Workflow Engine', desc: 'Approval chains, payout scheduling, dispute resolution, and compliance checks', color: '#F59E0B' },
      { layer: 'Analytics & Reporting', desc: 'Real-time dashboards (Grafana), ad-hoc queries, scheduled reports, data exports', color: '#EC4899' },
    ],
    apiExamples: [
      {
        method: 'POST',
        endpoint: '/api/v1/incentives/calculate',
        desc: 'Calculate incentives for a transaction batch',
        status: '202 Accepted',
        request: `POST /api/v1/incentives/calculate
Authorization: Bearer eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "batchId": "batch-2024-08-15-001",
  "transactions": [
    {
      "id": "txn-001",
      "salesRepId": "rep-123",
      "productId": "prod-premium",
      "amount": 15000.00,
      "currency": "USD",
      "timestamp": "2024-08-15T10:30:00Z",
      "metadata": { "region": "NA", "channel": "direct" }
    }
  ],
  "async": true
}`,
        response: `{
  "calculationId": "calc-abc123",
  "status": "PROCESSING",
  "estimatedCompletion": "2024-08-15T10:30:05Z",
  "pollUrl": "/api/v1/incentives/calculate/calc-abc123"
}`,
      },
      {
        method: 'GET',
        endpoint: '/api/v1/incentives/calculate/{id}',
        desc: 'Get calculation results',
        status: '200 OK',
        request: `GET /api/v1/incentives/calculate/calc-abc123
Authorization: Bearer eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...`,
        response: `{
  "calculationId": "calc-abc123",
  "batchId": "batch-2024-08-15-001",
  "status": "COMPLETED",
  "completedAt": "2024-08-15T10:30:03Z",
  "results": [
    {
      "transactionId": "txn-001",
      "salesRepId": "rep-123",
      "incentives": [
        {
          "ruleId": "rule-tier-1",
          "ruleName": "Premium Product Tier 1",
          "amount": 750.00,
          "currency": "USD",
          "matchedConditions": ["product=premium", "amount>10000"]
        },
        {
          "ruleId": "rule-quarterly-bonus",
          "ruleName": "Q3 Quarterly Bonus",
          "amount": 200.00,
          "currency": "USD",
          "matchedConditions": ["quarter=Q3", "total_sales>50000"]
        }
      ],
      "totalIncentive": 950.00
    }
  ],
  "summary": {
    "totalTransactions": 1,
    "totalIncentives": 950.00,
    "currency": "USD"
  }
}`,
      },
    ],
    dbSchema: `-- Incentive Engine Schema
CREATE TABLE campaigns (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(200) NOT NULL,
    description TEXT,
    start_date DATE NOT NULL,
    end_date DATE,
    status VARCHAR(20) DEFAULT 'draft', -- draft, active, paused, completed
    currency VARCHAR(3) DEFAULT 'USD',
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE incentive_rules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    campaign_id UUID REFERENCES campaigns(id) ON DELETE CASCADE,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    priority INTEGER DEFAULT 0,
    condition_expression TEXT NOT NULL, -- JSONLogic or custom DSL
    action_type VARCHAR(50) NOT NULL, -- 'fixed_amount', 'percentage', 'tiered', 'milestone'
    action_config JSONB NOT NULL, -- { "rate": 0.05, "cap": 1000, "tiers": [...] }
    applies_to JSONB, -- { "products": ["prod-1"], "regions": ["NA"], "channels": ["direct"] }
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE calculation_events (
    id BIGSERIAL PRIMARY KEY,
    calculation_id UUID NOT NULL,
    transaction_id VARCHAR(100) NOT NULL,
    sales_rep_id UUID NOT NULL,
    rule_id UUID REFERENCES incentive_rules(id),
    rule_name VARCHAR(200),
    input_data JSONB NOT NULL,
    matched_conditions TEXT[],
    computed_amount NUMERIC(15, 2) NOT NULL,
    currency VARCHAR(3) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
) PARTITION BY RANGE (created_at);

CREATE TABLE payouts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    calculation_id UUID NOT NULL,
    sales_rep_id UUID NOT NULL,
    period_start DATE NOT NULL,
    period_end DATE NOT NULL,
    gross_amount NUMERIC(15, 2) NOT NULL,
    adjustments NUMERIC(15, 2) DEFAULT 0,
    tax_amount NUMERIC(15, 2) DEFAULT 0,
    net_amount NUMERIC(15, 2) NOT NULL,
    currency VARCHAR(3) NOT NULL,
    status VARCHAR(20) DEFAULT 'pending', -- pending, approved, paid, disputed
    approved_by UUID REFERENCES users(id),
    approved_at TIMESTAMPTZ,
    paid_at TIMESTAMPTZ,
    payment_reference VARCHAR(100),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_calculation_events_calc_id ON calculation_events (calculation_id);
CREATE INDEX idx_calculation_events_rep_time ON calculation_events (sales_rep_id, created_at DESC);
CREATE INDEX idx_payouts_rep_period ON payouts (sales_rep_id, period_start, period_end);
CREATE INDEX idx_payouts_status ON payouts (status) WHERE status IN ('pending', 'approved');`,
  },
  'karang-taruna-08': {
    id: 'karang-taruna-08',
    title: 'Karang Taruna 08',
    subtitle: 'A community website for sharing the identity and information of Karang Taruna 08.',
    status: 'Production',
    date: 'Live Website',
    company: 'Community Website',
    liveUrl: 'https://karang-taruna-08.vercel.app/',
    image: '/assets/images/images.png',
    tags: ['Community', 'Organization', 'Website'],
    metrics: [],
    overview: 'A digital home for Karang Taruna 08, presenting the community identity and shared information in one clear place.',
    challenges: [],
    lessons: [],
    screenshots: [],
    architecture: [],
    apiExamples: [],
    dbSchema: '',
  },
  'portofolio-yesha': {
    id: 'portofolio-yesha',
    title: 'Portofolio Yesha',
    subtitle: 'A personal portfolio website for Yesha, bringing profile and selected work into a responsive presentation.',
    status: 'Production',
    date: 'Live Website',
    company: 'Personal Portfolio',
    liveUrl: 'https://portofolio-yesha.vercel.app/',
    image: '/assets/images/images.png',
    tags: ['Portfolio', 'Personal Brand', 'Website'],
    metrics: [],
    overview: 'A personal portfolio for Yesha, bringing profile, selected work, and contact information into a responsive presentation.',
    challenges: [],
    lessons: [],
    screenshots: [],
    architecture: [],
    apiExamples: [],
    dbSchema: '',
  },
  'brielle-shop': {
    id: 'brielle-shop',
    title: 'Brielle Shop',
    subtitle: 'An online storefront presenting apparel and product information for Brielle Shop.',
    status: 'Production',
    date: 'Live Website',
    company: 'Online Store',
    liveUrl: 'https://brielleshop.vercel.app/',
    image: '/assets/images/no_image.png',
    tags: ['E-commerce', 'Online Store', 'Website'],
    metrics: [],
    overview: 'An online storefront for Brielle Shop, presenting apparel and product information in a focused shopping experience.',
    challenges: [],
    lessons: [],
    screenshots: [],
    architecture: [],
    apiExamples: [],
    dbSchema: '',
  },
  'web-handover-v2': {
    id: 'web-handover-v2',
    title: 'Web Handover V2',
    subtitle: 'A web application centered on organizing handover context and work information.',
    status: 'Production',
    date: 'Live Website',
    company: 'Workflow Application',
    liveUrl: 'https://webhandoverv2.vercel.app',
    image: '/assets/images/images.png',
    tags: ['Handover', 'Workflow', 'Website'],
    metrics: [],
    overview: 'A handover-focused web application intended to keep transfer context and work information easier to review between collaborators.',
    challenges: [],
    lessons: [],
    screenshots: [],
    architecture: [],
    apiExamples: [],
    dbSchema: '',
  },
};