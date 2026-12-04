DECLARE @constraintName sysname;
DECLARE @sql nvarchar(max);

SELECT @constraintName = dc.name
FROM sys.default_constraints AS dc
JOIN sys.columns AS c
    ON c.object_id = dc.parent_object_id
    AND c.column_id = dc.parent_column_id
WHERE dc.parent_object_id = OBJECT_ID(N'dbo.users')
    AND c.name = N'created_at';

IF @constraintName IS NOT NULL
BEGIN
    SET @sql = N'ALTER TABLE dbo.users DROP CONSTRAINT '
        + QUOTENAME(@constraintName);
    EXEC sys.sp_executesql @sql;
END;

ALTER TABLE dbo.users
    ALTER COLUMN created_at DATETIMEOFFSET(7) NOT NULL;

ALTER TABLE dbo.users
    ADD CONSTRAINT df_users_created_at
    DEFAULT (TODATETIMEOFFSET(SYSUTCDATETIME(), '+00:00')) FOR created_at;

SET @constraintName = NULL;

SELECT @constraintName = dc.name
FROM sys.default_constraints AS dc
JOIN sys.columns AS c
    ON c.object_id = dc.parent_object_id
    AND c.column_id = dc.parent_column_id
WHERE dc.parent_object_id = OBJECT_ID(N'dbo.users')
    AND c.name = N'updated_at';

IF @constraintName IS NOT NULL
BEGIN
    SET @sql = N'ALTER TABLE dbo.users DROP CONSTRAINT '
        + QUOTENAME(@constraintName);
    EXEC sys.sp_executesql @sql;
END;

ALTER TABLE dbo.users
    ALTER COLUMN updated_at DATETIMEOFFSET(7) NOT NULL;

ALTER TABLE dbo.users
    ADD CONSTRAINT df_users_updated_at
    DEFAULT (TODATETIMEOFFSET(SYSUTCDATETIME(), '+00:00')) FOR updated_at;