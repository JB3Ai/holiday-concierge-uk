ALTER TABLE stays RENAME COLUMN subtotal_zar TO subtotal_gbp;
ALTER TABLE stays RENAME COLUMN festive_surcharge_zar TO festive_surcharge_gbp;
ALTER TABLE stays RENAME COLUMN total_zar TO total_gbp;
ALTER TABLE stays RENAME COLUMN deposit_zar TO deposit_gbp;
ALTER TABLE incidentals RENAME COLUMN amount_zar TO amount_gbp;
ALTER TABLE payment_events RENAME COLUMN amount_zar TO amount_gbp;
