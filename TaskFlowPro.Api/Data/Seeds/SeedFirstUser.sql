-- Seed: first admin user
-- Email   : admin@taskflowpro.com
-- Password: Admin@123  (BCrypt cost 11)

IF NOT EXISTS (SELECT 1 FROM [dbo].[Users] WHERE [Email] = 'admin@taskflowpro.com')
BEGIN
    INSERT INTO [dbo].[Users] ([FullName], [Email], [PasswordHash], [CreatedAt])
    VALUES (
        'Admin User',
        'admin@taskflowpro.com',
        '$2a$11$MaFLJ6QRTY8CMg0hNvmhuORymtmaf9muE4fJxXQVrELaBNyyqp8pi',
        GETUTCDATE()
    );

    PRINT 'First user created: admin@taskflowpro.com';
END
ELSE
BEGIN
    PRINT 'User already exists — skipped.';
END
