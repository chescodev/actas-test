-- SQL Server migration for initial Actas schema
CREATE TABLE [User] (
  [id] NVARCHAR(1000) NOT NULL,
  [email] NVARCHAR(1000) NOT NULL,
  [name] NVARCHAR(1000) NOT NULL,
  [jobTitle] NVARCHAR(1000) NOT NULL,
  [department] NVARCHAR(1000) NOT NULL,
  [createdAt] DATETIME2 NOT NULL CONSTRAINT [User_createdAt_df] DEFAULT CURRENT_TIMESTAMP,
  [updatedAt] DATETIME2 NOT NULL,
  CONSTRAINT [User_pkey] PRIMARY KEY CLUSTERED ([id]),
  CONSTRAINT [User_email_key] UNIQUE NONCLUSTERED ([email])
);

CREATE TABLE [Acta] (
  [id] NVARCHAR(1000) NOT NULL,
  [fecha] DATETIME2 NOT NULL,
  [codigoProyecto] NVARCHAR(1000) NOT NULL,
  [razonSocial] NVARCHAR(1000) NOT NULL,
  [objetoServicio] NVARCHAR(1000) NOT NULL,
  [ordenServicioNumero] NVARCHAR(1000) NOT NULL,
  [contactoProveedor] NVARCHAR(1000) NOT NULL,
  [valorContratado] DECIMAL(18,2) NOT NULL,
  [numeroContrato] NVARCHAR(1000),
  [fechaInicioServicio] DATETIME2 NOT NULL,
  [fechaFinServicioValorizacion] DATETIME2 NOT NULL,
  [tipoAceptacion] NVARCHAR(1000) NOT NULL,
  [porcentajeAceptacion] INT NOT NULL,
  [fechaEntrega] DATETIME2 NOT NULL,
  [importeNetoFacturar] DECIMAL(18,2) NOT NULL,
  [requiereInforme] BIT NOT NULL,
  [firmaUsuario] NVARCHAR(1000) NOT NULL,
  [firmaJefe] NVARCHAR(1000) NOT NULL,
  [firmaGerencia] NVARCHAR(1000) NOT NULL,
  [firmaProveedor] NVARCHAR(1000) NOT NULL,
  [userId] NVARCHAR(1000) NOT NULL,
  [createdAt] DATETIME2 NOT NULL CONSTRAINT [Acta_createdAt_df] DEFAULT CURRENT_TIMESTAMP,
  [updatedAt] DATETIME2 NOT NULL,
  CONSTRAINT [Acta_pkey] PRIMARY KEY CLUSTERED ([id]),
  CONSTRAINT [Acta_userId_fkey] FOREIGN KEY ([userId]) REFERENCES [User]([id]) ON DELETE NO ACTION ON UPDATE CASCADE
);

CREATE INDEX [Acta_codigoProyecto_idx] ON [Acta]([codigoProyecto]);
CREATE INDEX [Acta_fecha_idx] ON [Acta]([fecha]);
