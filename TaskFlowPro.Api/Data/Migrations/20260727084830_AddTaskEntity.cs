using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TaskFlowPro.Api.Data.Migrations
{
    /// <inheritdoc />
    public partial class AddTaskEntity : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.Sql(@"
IF OBJECT_ID(N'[Tasks]', N'U') IS NULL
BEGIN
    CREATE TABLE [Tasks]
    (
        [Id] int NOT NULL IDENTITY,
        [Title] nvarchar(max) NOT NULL,
        [Description] nvarchar(max) NULL,
        [Status] nvarchar(max) NOT NULL,
        [Priority] nvarchar(max) NOT NULL,
        [CreatedAt] datetime2 NOT NULL,
        [DueDate] datetime2 NULL,
        [CreatedByUserId] int NOT NULL,
        CONSTRAINT [PK_Tasks] PRIMARY KEY ([Id])
    );
END
");

            migrationBuilder.Sql(@"
IF NOT EXISTS (
    SELECT 1
    FROM sys.indexes
    WHERE name = N'IX_Tasks_CreatedByUserId'
      AND object_id = OBJECT_ID(N'[Tasks]')
)
BEGIN
    CREATE INDEX [IX_Tasks_CreatedByUserId]
    ON [Tasks] ([CreatedByUserId]);
END
");

            migrationBuilder.Sql(@"
IF NOT EXISTS (
    SELECT 1
    FROM sys.foreign_keys
    WHERE name = N'FK_Tasks_Users_CreatedByUserId'
      AND parent_object_id = OBJECT_ID(N'[Tasks]')
)
BEGIN
    ALTER TABLE [Tasks]
    ADD CONSTRAINT [FK_Tasks_Users_CreatedByUserId]
    FOREIGN KEY ([CreatedByUserId]) REFERENCES [Users]([Id]) ON DELETE CASCADE;
END
");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.Sql(@"
IF OBJECT_ID(N'[Tasks]', N'U') IS NOT NULL
BEGIN
    DROP TABLE [Tasks];
END
");
        }
    }
}
