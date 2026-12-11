ALTER TABLE notifications
    ADD COLUMN notification_type VARCHAR(20) NOT NULL DEFAULT 'INFO';
