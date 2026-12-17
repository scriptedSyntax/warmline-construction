CREATE TABLE public.estimate_requests (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 created_at timestamptz NOT NULL DEFAULT now(),
 name text NOT NULL CHECK (char_length(name) BETWEEN 2 AND 100),
 phone text NOT NULL CHECK (char_length(phone) BETWEEN 9 AND 16),
 project_type text NOT NULL CHECK (project_type IN ('residential','commercial','civil')),
 area integer NOT NULL CHECK (area BETWEEN 50 AND 5000),
 storeys integer NOT NULL CHECK (storeys BETWEEN 1 AND 4),
 method text NOT NULL CHECK (method IN ('masonry','eps')),
 price_low numeric NOT NULL,
 price_high numeric NOT NULL,
 months integer NOT NULL,
 contact_consent boolean NOT NULL CHECK (contact_consent = true),
 consent_version text NOT NULL,
 consent_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.estimate_requests TO service_role;
ALTER TABLE public.estimate_requests ENABLE ROW LEVEL SECURITY;