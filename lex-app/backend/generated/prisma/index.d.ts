
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Rol
 * 
 */
export type Rol = $Result.DefaultSelection<Prisma.$RolPayload>
/**
 * Model Usuario
 * 
 */
export type Usuario = $Result.DefaultSelection<Prisma.$UsuarioPayload>
/**
 * Model RefreshToken
 * 
 */
export type RefreshToken = $Result.DefaultSelection<Prisma.$RefreshTokenPayload>
/**
 * Model Cliente
 * 
 */
export type Cliente = $Result.DefaultSelection<Prisma.$ClientePayload>
/**
 * Model UsuarioCliente
 * 
 */
export type UsuarioCliente = $Result.DefaultSelection<Prisma.$UsuarioClientePayload>
/**
 * Model TipoRequisito
 * 
 */
export type TipoRequisito = $Result.DefaultSelection<Prisma.$TipoRequisitoPayload>
/**
 * Model Norma
 * 
 */
export type Norma = $Result.DefaultSelection<Prisma.$NormaPayload>
/**
 * Model Articulo
 * 
 */
export type Articulo = $Result.DefaultSelection<Prisma.$ArticuloPayload>
/**
 * Model Estado
 * 
 */
export type Estado = $Result.DefaultSelection<Prisma.$EstadoPayload>
/**
 * Model RequisitoCliente
 * 
 */
export type RequisitoCliente = $Result.DefaultSelection<Prisma.$RequisitoClientePayload>
/**
 * Model BitacoraEstado
 * 
 */
export type BitacoraEstado = $Result.DefaultSelection<Prisma.$BitacoraEstadoPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Rols
 * const rols = await prisma.rol.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Rols
   * const rols = await prisma.rol.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.rol`: Exposes CRUD operations for the **Rol** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Rols
    * const rols = await prisma.rol.findMany()
    * ```
    */
  get rol(): Prisma.RolDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.usuario`: Exposes CRUD operations for the **Usuario** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Usuarios
    * const usuarios = await prisma.usuario.findMany()
    * ```
    */
  get usuario(): Prisma.UsuarioDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.refreshToken`: Exposes CRUD operations for the **RefreshToken** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RefreshTokens
    * const refreshTokens = await prisma.refreshToken.findMany()
    * ```
    */
  get refreshToken(): Prisma.RefreshTokenDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.cliente`: Exposes CRUD operations for the **Cliente** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Clientes
    * const clientes = await prisma.cliente.findMany()
    * ```
    */
  get cliente(): Prisma.ClienteDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.usuarioCliente`: Exposes CRUD operations for the **UsuarioCliente** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more UsuarioClientes
    * const usuarioClientes = await prisma.usuarioCliente.findMany()
    * ```
    */
  get usuarioCliente(): Prisma.UsuarioClienteDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.tipoRequisito`: Exposes CRUD operations for the **TipoRequisito** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TipoRequisitos
    * const tipoRequisitos = await prisma.tipoRequisito.findMany()
    * ```
    */
  get tipoRequisito(): Prisma.TipoRequisitoDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.norma`: Exposes CRUD operations for the **Norma** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Normas
    * const normas = await prisma.norma.findMany()
    * ```
    */
  get norma(): Prisma.NormaDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.articulo`: Exposes CRUD operations for the **Articulo** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Articulos
    * const articulos = await prisma.articulo.findMany()
    * ```
    */
  get articulo(): Prisma.ArticuloDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.estado`: Exposes CRUD operations for the **Estado** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Estados
    * const estados = await prisma.estado.findMany()
    * ```
    */
  get estado(): Prisma.EstadoDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.requisitoCliente`: Exposes CRUD operations for the **RequisitoCliente** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RequisitoClientes
    * const requisitoClientes = await prisma.requisitoCliente.findMany()
    * ```
    */
  get requisitoCliente(): Prisma.RequisitoClienteDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.bitacoraEstado`: Exposes CRUD operations for the **BitacoraEstado** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more BitacoraEstados
    * const bitacoraEstados = await prisma.bitacoraEstado.findMany()
    * ```
    */
  get bitacoraEstado(): Prisma.BitacoraEstadoDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.8.2
   * Query Engine version: 2060c79ba17c6bb9f5823312b6f6b7f4a845738e
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Rol: 'Rol',
    Usuario: 'Usuario',
    RefreshToken: 'RefreshToken',
    Cliente: 'Cliente',
    UsuarioCliente: 'UsuarioCliente',
    TipoRequisito: 'TipoRequisito',
    Norma: 'Norma',
    Articulo: 'Articulo',
    Estado: 'Estado',
    RequisitoCliente: 'RequisitoCliente',
    BitacoraEstado: 'BitacoraEstado'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "rol" | "usuario" | "refreshToken" | "cliente" | "usuarioCliente" | "tipoRequisito" | "norma" | "articulo" | "estado" | "requisitoCliente" | "bitacoraEstado"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Rol: {
        payload: Prisma.$RolPayload<ExtArgs>
        fields: Prisma.RolFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RolFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RolFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolPayload>
          }
          findFirst: {
            args: Prisma.RolFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RolFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolPayload>
          }
          findMany: {
            args: Prisma.RolFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolPayload>[]
          }
          create: {
            args: Prisma.RolCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolPayload>
          }
          createMany: {
            args: Prisma.RolCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RolCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolPayload>[]
          }
          delete: {
            args: Prisma.RolDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolPayload>
          }
          update: {
            args: Prisma.RolUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolPayload>
          }
          deleteMany: {
            args: Prisma.RolDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RolUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RolUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolPayload>[]
          }
          upsert: {
            args: Prisma.RolUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolPayload>
          }
          aggregate: {
            args: Prisma.RolAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRol>
          }
          groupBy: {
            args: Prisma.RolGroupByArgs<ExtArgs>
            result: $Utils.Optional<RolGroupByOutputType>[]
          }
          count: {
            args: Prisma.RolCountArgs<ExtArgs>
            result: $Utils.Optional<RolCountAggregateOutputType> | number
          }
        }
      }
      Usuario: {
        payload: Prisma.$UsuarioPayload<ExtArgs>
        fields: Prisma.UsuarioFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UsuarioFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UsuarioFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          findFirst: {
            args: Prisma.UsuarioFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UsuarioFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          findMany: {
            args: Prisma.UsuarioFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>[]
          }
          create: {
            args: Prisma.UsuarioCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          createMany: {
            args: Prisma.UsuarioCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UsuarioCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>[]
          }
          delete: {
            args: Prisma.UsuarioDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          update: {
            args: Prisma.UsuarioUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          deleteMany: {
            args: Prisma.UsuarioDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UsuarioUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UsuarioUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>[]
          }
          upsert: {
            args: Prisma.UsuarioUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          aggregate: {
            args: Prisma.UsuarioAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUsuario>
          }
          groupBy: {
            args: Prisma.UsuarioGroupByArgs<ExtArgs>
            result: $Utils.Optional<UsuarioGroupByOutputType>[]
          }
          count: {
            args: Prisma.UsuarioCountArgs<ExtArgs>
            result: $Utils.Optional<UsuarioCountAggregateOutputType> | number
          }
        }
      }
      RefreshToken: {
        payload: Prisma.$RefreshTokenPayload<ExtArgs>
        fields: Prisma.RefreshTokenFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RefreshTokenFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RefreshTokenFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>
          }
          findFirst: {
            args: Prisma.RefreshTokenFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RefreshTokenFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>
          }
          findMany: {
            args: Prisma.RefreshTokenFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>[]
          }
          create: {
            args: Prisma.RefreshTokenCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>
          }
          createMany: {
            args: Prisma.RefreshTokenCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RefreshTokenCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>[]
          }
          delete: {
            args: Prisma.RefreshTokenDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>
          }
          update: {
            args: Prisma.RefreshTokenUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>
          }
          deleteMany: {
            args: Prisma.RefreshTokenDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RefreshTokenUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RefreshTokenUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>[]
          }
          upsert: {
            args: Prisma.RefreshTokenUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>
          }
          aggregate: {
            args: Prisma.RefreshTokenAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRefreshToken>
          }
          groupBy: {
            args: Prisma.RefreshTokenGroupByArgs<ExtArgs>
            result: $Utils.Optional<RefreshTokenGroupByOutputType>[]
          }
          count: {
            args: Prisma.RefreshTokenCountArgs<ExtArgs>
            result: $Utils.Optional<RefreshTokenCountAggregateOutputType> | number
          }
        }
      }
      Cliente: {
        payload: Prisma.$ClientePayload<ExtArgs>
        fields: Prisma.ClienteFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ClienteFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClientePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ClienteFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClientePayload>
          }
          findFirst: {
            args: Prisma.ClienteFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClientePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ClienteFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClientePayload>
          }
          findMany: {
            args: Prisma.ClienteFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClientePayload>[]
          }
          create: {
            args: Prisma.ClienteCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClientePayload>
          }
          createMany: {
            args: Prisma.ClienteCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ClienteCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClientePayload>[]
          }
          delete: {
            args: Prisma.ClienteDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClientePayload>
          }
          update: {
            args: Prisma.ClienteUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClientePayload>
          }
          deleteMany: {
            args: Prisma.ClienteDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ClienteUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ClienteUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClientePayload>[]
          }
          upsert: {
            args: Prisma.ClienteUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClientePayload>
          }
          aggregate: {
            args: Prisma.ClienteAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCliente>
          }
          groupBy: {
            args: Prisma.ClienteGroupByArgs<ExtArgs>
            result: $Utils.Optional<ClienteGroupByOutputType>[]
          }
          count: {
            args: Prisma.ClienteCountArgs<ExtArgs>
            result: $Utils.Optional<ClienteCountAggregateOutputType> | number
          }
        }
      }
      UsuarioCliente: {
        payload: Prisma.$UsuarioClientePayload<ExtArgs>
        fields: Prisma.UsuarioClienteFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UsuarioClienteFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioClientePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UsuarioClienteFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioClientePayload>
          }
          findFirst: {
            args: Prisma.UsuarioClienteFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioClientePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UsuarioClienteFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioClientePayload>
          }
          findMany: {
            args: Prisma.UsuarioClienteFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioClientePayload>[]
          }
          create: {
            args: Prisma.UsuarioClienteCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioClientePayload>
          }
          createMany: {
            args: Prisma.UsuarioClienteCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UsuarioClienteCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioClientePayload>[]
          }
          delete: {
            args: Prisma.UsuarioClienteDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioClientePayload>
          }
          update: {
            args: Prisma.UsuarioClienteUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioClientePayload>
          }
          deleteMany: {
            args: Prisma.UsuarioClienteDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UsuarioClienteUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UsuarioClienteUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioClientePayload>[]
          }
          upsert: {
            args: Prisma.UsuarioClienteUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioClientePayload>
          }
          aggregate: {
            args: Prisma.UsuarioClienteAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUsuarioCliente>
          }
          groupBy: {
            args: Prisma.UsuarioClienteGroupByArgs<ExtArgs>
            result: $Utils.Optional<UsuarioClienteGroupByOutputType>[]
          }
          count: {
            args: Prisma.UsuarioClienteCountArgs<ExtArgs>
            result: $Utils.Optional<UsuarioClienteCountAggregateOutputType> | number
          }
        }
      }
      TipoRequisito: {
        payload: Prisma.$TipoRequisitoPayload<ExtArgs>
        fields: Prisma.TipoRequisitoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TipoRequisitoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TipoRequisitoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TipoRequisitoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TipoRequisitoPayload>
          }
          findFirst: {
            args: Prisma.TipoRequisitoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TipoRequisitoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TipoRequisitoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TipoRequisitoPayload>
          }
          findMany: {
            args: Prisma.TipoRequisitoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TipoRequisitoPayload>[]
          }
          create: {
            args: Prisma.TipoRequisitoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TipoRequisitoPayload>
          }
          createMany: {
            args: Prisma.TipoRequisitoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TipoRequisitoCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TipoRequisitoPayload>[]
          }
          delete: {
            args: Prisma.TipoRequisitoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TipoRequisitoPayload>
          }
          update: {
            args: Prisma.TipoRequisitoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TipoRequisitoPayload>
          }
          deleteMany: {
            args: Prisma.TipoRequisitoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TipoRequisitoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TipoRequisitoUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TipoRequisitoPayload>[]
          }
          upsert: {
            args: Prisma.TipoRequisitoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TipoRequisitoPayload>
          }
          aggregate: {
            args: Prisma.TipoRequisitoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTipoRequisito>
          }
          groupBy: {
            args: Prisma.TipoRequisitoGroupByArgs<ExtArgs>
            result: $Utils.Optional<TipoRequisitoGroupByOutputType>[]
          }
          count: {
            args: Prisma.TipoRequisitoCountArgs<ExtArgs>
            result: $Utils.Optional<TipoRequisitoCountAggregateOutputType> | number
          }
        }
      }
      Norma: {
        payload: Prisma.$NormaPayload<ExtArgs>
        fields: Prisma.NormaFieldRefs
        operations: {
          findUnique: {
            args: Prisma.NormaFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NormaPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.NormaFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NormaPayload>
          }
          findFirst: {
            args: Prisma.NormaFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NormaPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.NormaFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NormaPayload>
          }
          findMany: {
            args: Prisma.NormaFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NormaPayload>[]
          }
          create: {
            args: Prisma.NormaCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NormaPayload>
          }
          createMany: {
            args: Prisma.NormaCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.NormaCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NormaPayload>[]
          }
          delete: {
            args: Prisma.NormaDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NormaPayload>
          }
          update: {
            args: Prisma.NormaUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NormaPayload>
          }
          deleteMany: {
            args: Prisma.NormaDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.NormaUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.NormaUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NormaPayload>[]
          }
          upsert: {
            args: Prisma.NormaUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NormaPayload>
          }
          aggregate: {
            args: Prisma.NormaAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateNorma>
          }
          groupBy: {
            args: Prisma.NormaGroupByArgs<ExtArgs>
            result: $Utils.Optional<NormaGroupByOutputType>[]
          }
          count: {
            args: Prisma.NormaCountArgs<ExtArgs>
            result: $Utils.Optional<NormaCountAggregateOutputType> | number
          }
        }
      }
      Articulo: {
        payload: Prisma.$ArticuloPayload<ExtArgs>
        fields: Prisma.ArticuloFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ArticuloFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArticuloPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ArticuloFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArticuloPayload>
          }
          findFirst: {
            args: Prisma.ArticuloFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArticuloPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ArticuloFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArticuloPayload>
          }
          findMany: {
            args: Prisma.ArticuloFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArticuloPayload>[]
          }
          create: {
            args: Prisma.ArticuloCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArticuloPayload>
          }
          createMany: {
            args: Prisma.ArticuloCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ArticuloCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArticuloPayload>[]
          }
          delete: {
            args: Prisma.ArticuloDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArticuloPayload>
          }
          update: {
            args: Prisma.ArticuloUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArticuloPayload>
          }
          deleteMany: {
            args: Prisma.ArticuloDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ArticuloUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ArticuloUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArticuloPayload>[]
          }
          upsert: {
            args: Prisma.ArticuloUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArticuloPayload>
          }
          aggregate: {
            args: Prisma.ArticuloAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateArticulo>
          }
          groupBy: {
            args: Prisma.ArticuloGroupByArgs<ExtArgs>
            result: $Utils.Optional<ArticuloGroupByOutputType>[]
          }
          count: {
            args: Prisma.ArticuloCountArgs<ExtArgs>
            result: $Utils.Optional<ArticuloCountAggregateOutputType> | number
          }
        }
      }
      Estado: {
        payload: Prisma.$EstadoPayload<ExtArgs>
        fields: Prisma.EstadoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.EstadoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EstadoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.EstadoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EstadoPayload>
          }
          findFirst: {
            args: Prisma.EstadoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EstadoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.EstadoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EstadoPayload>
          }
          findMany: {
            args: Prisma.EstadoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EstadoPayload>[]
          }
          create: {
            args: Prisma.EstadoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EstadoPayload>
          }
          createMany: {
            args: Prisma.EstadoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.EstadoCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EstadoPayload>[]
          }
          delete: {
            args: Prisma.EstadoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EstadoPayload>
          }
          update: {
            args: Prisma.EstadoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EstadoPayload>
          }
          deleteMany: {
            args: Prisma.EstadoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.EstadoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.EstadoUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EstadoPayload>[]
          }
          upsert: {
            args: Prisma.EstadoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EstadoPayload>
          }
          aggregate: {
            args: Prisma.EstadoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateEstado>
          }
          groupBy: {
            args: Prisma.EstadoGroupByArgs<ExtArgs>
            result: $Utils.Optional<EstadoGroupByOutputType>[]
          }
          count: {
            args: Prisma.EstadoCountArgs<ExtArgs>
            result: $Utils.Optional<EstadoCountAggregateOutputType> | number
          }
        }
      }
      RequisitoCliente: {
        payload: Prisma.$RequisitoClientePayload<ExtArgs>
        fields: Prisma.RequisitoClienteFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RequisitoClienteFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RequisitoClientePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RequisitoClienteFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RequisitoClientePayload>
          }
          findFirst: {
            args: Prisma.RequisitoClienteFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RequisitoClientePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RequisitoClienteFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RequisitoClientePayload>
          }
          findMany: {
            args: Prisma.RequisitoClienteFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RequisitoClientePayload>[]
          }
          create: {
            args: Prisma.RequisitoClienteCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RequisitoClientePayload>
          }
          createMany: {
            args: Prisma.RequisitoClienteCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RequisitoClienteCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RequisitoClientePayload>[]
          }
          delete: {
            args: Prisma.RequisitoClienteDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RequisitoClientePayload>
          }
          update: {
            args: Prisma.RequisitoClienteUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RequisitoClientePayload>
          }
          deleteMany: {
            args: Prisma.RequisitoClienteDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RequisitoClienteUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RequisitoClienteUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RequisitoClientePayload>[]
          }
          upsert: {
            args: Prisma.RequisitoClienteUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RequisitoClientePayload>
          }
          aggregate: {
            args: Prisma.RequisitoClienteAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRequisitoCliente>
          }
          groupBy: {
            args: Prisma.RequisitoClienteGroupByArgs<ExtArgs>
            result: $Utils.Optional<RequisitoClienteGroupByOutputType>[]
          }
          count: {
            args: Prisma.RequisitoClienteCountArgs<ExtArgs>
            result: $Utils.Optional<RequisitoClienteCountAggregateOutputType> | number
          }
        }
      }
      BitacoraEstado: {
        payload: Prisma.$BitacoraEstadoPayload<ExtArgs>
        fields: Prisma.BitacoraEstadoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BitacoraEstadoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BitacoraEstadoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BitacoraEstadoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BitacoraEstadoPayload>
          }
          findFirst: {
            args: Prisma.BitacoraEstadoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BitacoraEstadoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BitacoraEstadoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BitacoraEstadoPayload>
          }
          findMany: {
            args: Prisma.BitacoraEstadoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BitacoraEstadoPayload>[]
          }
          create: {
            args: Prisma.BitacoraEstadoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BitacoraEstadoPayload>
          }
          createMany: {
            args: Prisma.BitacoraEstadoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BitacoraEstadoCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BitacoraEstadoPayload>[]
          }
          delete: {
            args: Prisma.BitacoraEstadoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BitacoraEstadoPayload>
          }
          update: {
            args: Prisma.BitacoraEstadoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BitacoraEstadoPayload>
          }
          deleteMany: {
            args: Prisma.BitacoraEstadoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BitacoraEstadoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.BitacoraEstadoUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BitacoraEstadoPayload>[]
          }
          upsert: {
            args: Prisma.BitacoraEstadoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BitacoraEstadoPayload>
          }
          aggregate: {
            args: Prisma.BitacoraEstadoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBitacoraEstado>
          }
          groupBy: {
            args: Prisma.BitacoraEstadoGroupByArgs<ExtArgs>
            result: $Utils.Optional<BitacoraEstadoGroupByOutputType>[]
          }
          count: {
            args: Prisma.BitacoraEstadoCountArgs<ExtArgs>
            result: $Utils.Optional<BitacoraEstadoCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    rol?: RolOmit
    usuario?: UsuarioOmit
    refreshToken?: RefreshTokenOmit
    cliente?: ClienteOmit
    usuarioCliente?: UsuarioClienteOmit
    tipoRequisito?: TipoRequisitoOmit
    norma?: NormaOmit
    articulo?: ArticuloOmit
    estado?: EstadoOmit
    requisitoCliente?: RequisitoClienteOmit
    bitacoraEstado?: BitacoraEstadoOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type RolCountOutputType
   */

  export type RolCountOutputType = {
    usuarios: number
  }

  export type RolCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    usuarios?: boolean | RolCountOutputTypeCountUsuariosArgs
  }

  // Custom InputTypes
  /**
   * RolCountOutputType without action
   */
  export type RolCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RolCountOutputType
     */
    select?: RolCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RolCountOutputType without action
   */
  export type RolCountOutputTypeCountUsuariosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UsuarioWhereInput
  }


  /**
   * Count Type UsuarioCountOutputType
   */

  export type UsuarioCountOutputType = {
    tokens: number
    clientes: number
    bitacoras: number
  }

  export type UsuarioCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tokens?: boolean | UsuarioCountOutputTypeCountTokensArgs
    clientes?: boolean | UsuarioCountOutputTypeCountClientesArgs
    bitacoras?: boolean | UsuarioCountOutputTypeCountBitacorasArgs
  }

  // Custom InputTypes
  /**
   * UsuarioCountOutputType without action
   */
  export type UsuarioCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsuarioCountOutputType
     */
    select?: UsuarioCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UsuarioCountOutputType without action
   */
  export type UsuarioCountOutputTypeCountTokensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RefreshTokenWhereInput
  }

  /**
   * UsuarioCountOutputType without action
   */
  export type UsuarioCountOutputTypeCountClientesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UsuarioClienteWhereInput
  }

  /**
   * UsuarioCountOutputType without action
   */
  export type UsuarioCountOutputTypeCountBitacorasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BitacoraEstadoWhereInput
  }


  /**
   * Count Type ClienteCountOutputType
   */

  export type ClienteCountOutputType = {
    usuarios: number
    requisitos: number
  }

  export type ClienteCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    usuarios?: boolean | ClienteCountOutputTypeCountUsuariosArgs
    requisitos?: boolean | ClienteCountOutputTypeCountRequisitosArgs
  }

  // Custom InputTypes
  /**
   * ClienteCountOutputType without action
   */
  export type ClienteCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ClienteCountOutputType
     */
    select?: ClienteCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ClienteCountOutputType without action
   */
  export type ClienteCountOutputTypeCountUsuariosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UsuarioClienteWhereInput
  }

  /**
   * ClienteCountOutputType without action
   */
  export type ClienteCountOutputTypeCountRequisitosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RequisitoClienteWhereInput
  }


  /**
   * Count Type TipoRequisitoCountOutputType
   */

  export type TipoRequisitoCountOutputType = {
    normas: number
  }

  export type TipoRequisitoCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    normas?: boolean | TipoRequisitoCountOutputTypeCountNormasArgs
  }

  // Custom InputTypes
  /**
   * TipoRequisitoCountOutputType without action
   */
  export type TipoRequisitoCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoRequisitoCountOutputType
     */
    select?: TipoRequisitoCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TipoRequisitoCountOutputType without action
   */
  export type TipoRequisitoCountOutputTypeCountNormasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: NormaWhereInput
  }


  /**
   * Count Type NormaCountOutputType
   */

  export type NormaCountOutputType = {
    articulos: number
  }

  export type NormaCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    articulos?: boolean | NormaCountOutputTypeCountArticulosArgs
  }

  // Custom InputTypes
  /**
   * NormaCountOutputType without action
   */
  export type NormaCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NormaCountOutputType
     */
    select?: NormaCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * NormaCountOutputType without action
   */
  export type NormaCountOutputTypeCountArticulosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArticuloWhereInput
  }


  /**
   * Count Type ArticuloCountOutputType
   */

  export type ArticuloCountOutputType = {
    requisitosCliente: number
  }

  export type ArticuloCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    requisitosCliente?: boolean | ArticuloCountOutputTypeCountRequisitosClienteArgs
  }

  // Custom InputTypes
  /**
   * ArticuloCountOutputType without action
   */
  export type ArticuloCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArticuloCountOutputType
     */
    select?: ArticuloCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ArticuloCountOutputType without action
   */
  export type ArticuloCountOutputTypeCountRequisitosClienteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RequisitoClienteWhereInput
  }


  /**
   * Count Type EstadoCountOutputType
   */

  export type EstadoCountOutputType = {
    requisitos: number
    bitacorasAnterior: number
    bitacorasNuevo: number
  }

  export type EstadoCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    requisitos?: boolean | EstadoCountOutputTypeCountRequisitosArgs
    bitacorasAnterior?: boolean | EstadoCountOutputTypeCountBitacorasAnteriorArgs
    bitacorasNuevo?: boolean | EstadoCountOutputTypeCountBitacorasNuevoArgs
  }

  // Custom InputTypes
  /**
   * EstadoCountOutputType without action
   */
  export type EstadoCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EstadoCountOutputType
     */
    select?: EstadoCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * EstadoCountOutputType without action
   */
  export type EstadoCountOutputTypeCountRequisitosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RequisitoClienteWhereInput
  }

  /**
   * EstadoCountOutputType without action
   */
  export type EstadoCountOutputTypeCountBitacorasAnteriorArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BitacoraEstadoWhereInput
  }

  /**
   * EstadoCountOutputType without action
   */
  export type EstadoCountOutputTypeCountBitacorasNuevoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BitacoraEstadoWhereInput
  }


  /**
   * Count Type RequisitoClienteCountOutputType
   */

  export type RequisitoClienteCountOutputType = {
    bitacora: number
  }

  export type RequisitoClienteCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    bitacora?: boolean | RequisitoClienteCountOutputTypeCountBitacoraArgs
  }

  // Custom InputTypes
  /**
   * RequisitoClienteCountOutputType without action
   */
  export type RequisitoClienteCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RequisitoClienteCountOutputType
     */
    select?: RequisitoClienteCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RequisitoClienteCountOutputType without action
   */
  export type RequisitoClienteCountOutputTypeCountBitacoraArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BitacoraEstadoWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Rol
   */

  export type AggregateRol = {
    _count: RolCountAggregateOutputType | null
    _avg: RolAvgAggregateOutputType | null
    _sum: RolSumAggregateOutputType | null
    _min: RolMinAggregateOutputType | null
    _max: RolMaxAggregateOutputType | null
  }

  export type RolAvgAggregateOutputType = {
    id: number | null
  }

  export type RolSumAggregateOutputType = {
    id: number | null
  }

  export type RolMinAggregateOutputType = {
    id: number | null
    nombre: string | null
    descripcion: string | null
  }

  export type RolMaxAggregateOutputType = {
    id: number | null
    nombre: string | null
    descripcion: string | null
  }

  export type RolCountAggregateOutputType = {
    id: number
    nombre: number
    descripcion: number
    _all: number
  }


  export type RolAvgAggregateInputType = {
    id?: true
  }

  export type RolSumAggregateInputType = {
    id?: true
  }

  export type RolMinAggregateInputType = {
    id?: true
    nombre?: true
    descripcion?: true
  }

  export type RolMaxAggregateInputType = {
    id?: true
    nombre?: true
    descripcion?: true
  }

  export type RolCountAggregateInputType = {
    id?: true
    nombre?: true
    descripcion?: true
    _all?: true
  }

  export type RolAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Rol to aggregate.
     */
    where?: RolWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Rols to fetch.
     */
    orderBy?: RolOrderByWithRelationInput | RolOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RolWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Rols from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Rols.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Rols
    **/
    _count?: true | RolCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RolAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RolSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RolMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RolMaxAggregateInputType
  }

  export type GetRolAggregateType<T extends RolAggregateArgs> = {
        [P in keyof T & keyof AggregateRol]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRol[P]>
      : GetScalarType<T[P], AggregateRol[P]>
  }




  export type RolGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RolWhereInput
    orderBy?: RolOrderByWithAggregationInput | RolOrderByWithAggregationInput[]
    by: RolScalarFieldEnum[] | RolScalarFieldEnum
    having?: RolScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RolCountAggregateInputType | true
    _avg?: RolAvgAggregateInputType
    _sum?: RolSumAggregateInputType
    _min?: RolMinAggregateInputType
    _max?: RolMaxAggregateInputType
  }

  export type RolGroupByOutputType = {
    id: number
    nombre: string
    descripcion: string | null
    _count: RolCountAggregateOutputType | null
    _avg: RolAvgAggregateOutputType | null
    _sum: RolSumAggregateOutputType | null
    _min: RolMinAggregateOutputType | null
    _max: RolMaxAggregateOutputType | null
  }

  type GetRolGroupByPayload<T extends RolGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RolGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RolGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RolGroupByOutputType[P]>
            : GetScalarType<T[P], RolGroupByOutputType[P]>
        }
      >
    >


  export type RolSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    descripcion?: boolean
    usuarios?: boolean | Rol$usuariosArgs<ExtArgs>
    _count?: boolean | RolCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["rol"]>

  export type RolSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    descripcion?: boolean
  }, ExtArgs["result"]["rol"]>

  export type RolSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    descripcion?: boolean
  }, ExtArgs["result"]["rol"]>

  export type RolSelectScalar = {
    id?: boolean
    nombre?: boolean
    descripcion?: boolean
  }

  export type RolOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nombre" | "descripcion", ExtArgs["result"]["rol"]>
  export type RolInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    usuarios?: boolean | Rol$usuariosArgs<ExtArgs>
    _count?: boolean | RolCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type RolIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type RolIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $RolPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Rol"
    objects: {
      usuarios: Prisma.$UsuarioPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      nombre: string
      descripcion: string | null
    }, ExtArgs["result"]["rol"]>
    composites: {}
  }

  type RolGetPayload<S extends boolean | null | undefined | RolDefaultArgs> = $Result.GetResult<Prisma.$RolPayload, S>

  type RolCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RolFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RolCountAggregateInputType | true
    }

  export interface RolDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Rol'], meta: { name: 'Rol' } }
    /**
     * Find zero or one Rol that matches the filter.
     * @param {RolFindUniqueArgs} args - Arguments to find a Rol
     * @example
     * // Get one Rol
     * const rol = await prisma.rol.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RolFindUniqueArgs>(args: SelectSubset<T, RolFindUniqueArgs<ExtArgs>>): Prisma__RolClient<$Result.GetResult<Prisma.$RolPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Rol that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RolFindUniqueOrThrowArgs} args - Arguments to find a Rol
     * @example
     * // Get one Rol
     * const rol = await prisma.rol.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RolFindUniqueOrThrowArgs>(args: SelectSubset<T, RolFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RolClient<$Result.GetResult<Prisma.$RolPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Rol that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RolFindFirstArgs} args - Arguments to find a Rol
     * @example
     * // Get one Rol
     * const rol = await prisma.rol.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RolFindFirstArgs>(args?: SelectSubset<T, RolFindFirstArgs<ExtArgs>>): Prisma__RolClient<$Result.GetResult<Prisma.$RolPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Rol that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RolFindFirstOrThrowArgs} args - Arguments to find a Rol
     * @example
     * // Get one Rol
     * const rol = await prisma.rol.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RolFindFirstOrThrowArgs>(args?: SelectSubset<T, RolFindFirstOrThrowArgs<ExtArgs>>): Prisma__RolClient<$Result.GetResult<Prisma.$RolPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Rols that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RolFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Rols
     * const rols = await prisma.rol.findMany()
     * 
     * // Get first 10 Rols
     * const rols = await prisma.rol.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const rolWithIdOnly = await prisma.rol.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RolFindManyArgs>(args?: SelectSubset<T, RolFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RolPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Rol.
     * @param {RolCreateArgs} args - Arguments to create a Rol.
     * @example
     * // Create one Rol
     * const Rol = await prisma.rol.create({
     *   data: {
     *     // ... data to create a Rol
     *   }
     * })
     * 
     */
    create<T extends RolCreateArgs>(args: SelectSubset<T, RolCreateArgs<ExtArgs>>): Prisma__RolClient<$Result.GetResult<Prisma.$RolPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Rols.
     * @param {RolCreateManyArgs} args - Arguments to create many Rols.
     * @example
     * // Create many Rols
     * const rol = await prisma.rol.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RolCreateManyArgs>(args?: SelectSubset<T, RolCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Rols and returns the data saved in the database.
     * @param {RolCreateManyAndReturnArgs} args - Arguments to create many Rols.
     * @example
     * // Create many Rols
     * const rol = await prisma.rol.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Rols and only return the `id`
     * const rolWithIdOnly = await prisma.rol.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RolCreateManyAndReturnArgs>(args?: SelectSubset<T, RolCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RolPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Rol.
     * @param {RolDeleteArgs} args - Arguments to delete one Rol.
     * @example
     * // Delete one Rol
     * const Rol = await prisma.rol.delete({
     *   where: {
     *     // ... filter to delete one Rol
     *   }
     * })
     * 
     */
    delete<T extends RolDeleteArgs>(args: SelectSubset<T, RolDeleteArgs<ExtArgs>>): Prisma__RolClient<$Result.GetResult<Prisma.$RolPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Rol.
     * @param {RolUpdateArgs} args - Arguments to update one Rol.
     * @example
     * // Update one Rol
     * const rol = await prisma.rol.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RolUpdateArgs>(args: SelectSubset<T, RolUpdateArgs<ExtArgs>>): Prisma__RolClient<$Result.GetResult<Prisma.$RolPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Rols.
     * @param {RolDeleteManyArgs} args - Arguments to filter Rols to delete.
     * @example
     * // Delete a few Rols
     * const { count } = await prisma.rol.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RolDeleteManyArgs>(args?: SelectSubset<T, RolDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Rols.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RolUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Rols
     * const rol = await prisma.rol.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RolUpdateManyArgs>(args: SelectSubset<T, RolUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Rols and returns the data updated in the database.
     * @param {RolUpdateManyAndReturnArgs} args - Arguments to update many Rols.
     * @example
     * // Update many Rols
     * const rol = await prisma.rol.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Rols and only return the `id`
     * const rolWithIdOnly = await prisma.rol.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends RolUpdateManyAndReturnArgs>(args: SelectSubset<T, RolUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RolPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Rol.
     * @param {RolUpsertArgs} args - Arguments to update or create a Rol.
     * @example
     * // Update or create a Rol
     * const rol = await prisma.rol.upsert({
     *   create: {
     *     // ... data to create a Rol
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Rol we want to update
     *   }
     * })
     */
    upsert<T extends RolUpsertArgs>(args: SelectSubset<T, RolUpsertArgs<ExtArgs>>): Prisma__RolClient<$Result.GetResult<Prisma.$RolPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Rols.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RolCountArgs} args - Arguments to filter Rols to count.
     * @example
     * // Count the number of Rols
     * const count = await prisma.rol.count({
     *   where: {
     *     // ... the filter for the Rols we want to count
     *   }
     * })
    **/
    count<T extends RolCountArgs>(
      args?: Subset<T, RolCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RolCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Rol.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RolAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RolAggregateArgs>(args: Subset<T, RolAggregateArgs>): Prisma.PrismaPromise<GetRolAggregateType<T>>

    /**
     * Group by Rol.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RolGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RolGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RolGroupByArgs['orderBy'] }
        : { orderBy?: RolGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RolGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRolGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Rol model
   */
  readonly fields: RolFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Rol.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RolClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    usuarios<T extends Rol$usuariosArgs<ExtArgs> = {}>(args?: Subset<T, Rol$usuariosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Rol model
   */
  interface RolFieldRefs {
    readonly id: FieldRef<"Rol", 'Int'>
    readonly nombre: FieldRef<"Rol", 'String'>
    readonly descripcion: FieldRef<"Rol", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Rol findUnique
   */
  export type RolFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rol
     */
    select?: RolSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rol
     */
    omit?: RolOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RolInclude<ExtArgs> | null
    /**
     * Filter, which Rol to fetch.
     */
    where: RolWhereUniqueInput
  }

  /**
   * Rol findUniqueOrThrow
   */
  export type RolFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rol
     */
    select?: RolSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rol
     */
    omit?: RolOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RolInclude<ExtArgs> | null
    /**
     * Filter, which Rol to fetch.
     */
    where: RolWhereUniqueInput
  }

  /**
   * Rol findFirst
   */
  export type RolFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rol
     */
    select?: RolSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rol
     */
    omit?: RolOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RolInclude<ExtArgs> | null
    /**
     * Filter, which Rol to fetch.
     */
    where?: RolWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Rols to fetch.
     */
    orderBy?: RolOrderByWithRelationInput | RolOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Rols.
     */
    cursor?: RolWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Rols from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Rols.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Rols.
     */
    distinct?: RolScalarFieldEnum | RolScalarFieldEnum[]
  }

  /**
   * Rol findFirstOrThrow
   */
  export type RolFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rol
     */
    select?: RolSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rol
     */
    omit?: RolOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RolInclude<ExtArgs> | null
    /**
     * Filter, which Rol to fetch.
     */
    where?: RolWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Rols to fetch.
     */
    orderBy?: RolOrderByWithRelationInput | RolOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Rols.
     */
    cursor?: RolWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Rols from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Rols.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Rols.
     */
    distinct?: RolScalarFieldEnum | RolScalarFieldEnum[]
  }

  /**
   * Rol findMany
   */
  export type RolFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rol
     */
    select?: RolSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rol
     */
    omit?: RolOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RolInclude<ExtArgs> | null
    /**
     * Filter, which Rols to fetch.
     */
    where?: RolWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Rols to fetch.
     */
    orderBy?: RolOrderByWithRelationInput | RolOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Rols.
     */
    cursor?: RolWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Rols from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Rols.
     */
    skip?: number
    distinct?: RolScalarFieldEnum | RolScalarFieldEnum[]
  }

  /**
   * Rol create
   */
  export type RolCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rol
     */
    select?: RolSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rol
     */
    omit?: RolOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RolInclude<ExtArgs> | null
    /**
     * The data needed to create a Rol.
     */
    data: XOR<RolCreateInput, RolUncheckedCreateInput>
  }

  /**
   * Rol createMany
   */
  export type RolCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Rols.
     */
    data: RolCreateManyInput | RolCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Rol createManyAndReturn
   */
  export type RolCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rol
     */
    select?: RolSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Rol
     */
    omit?: RolOmit<ExtArgs> | null
    /**
     * The data used to create many Rols.
     */
    data: RolCreateManyInput | RolCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Rol update
   */
  export type RolUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rol
     */
    select?: RolSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rol
     */
    omit?: RolOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RolInclude<ExtArgs> | null
    /**
     * The data needed to update a Rol.
     */
    data: XOR<RolUpdateInput, RolUncheckedUpdateInput>
    /**
     * Choose, which Rol to update.
     */
    where: RolWhereUniqueInput
  }

  /**
   * Rol updateMany
   */
  export type RolUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Rols.
     */
    data: XOR<RolUpdateManyMutationInput, RolUncheckedUpdateManyInput>
    /**
     * Filter which Rols to update
     */
    where?: RolWhereInput
    /**
     * Limit how many Rols to update.
     */
    limit?: number
  }

  /**
   * Rol updateManyAndReturn
   */
  export type RolUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rol
     */
    select?: RolSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Rol
     */
    omit?: RolOmit<ExtArgs> | null
    /**
     * The data used to update Rols.
     */
    data: XOR<RolUpdateManyMutationInput, RolUncheckedUpdateManyInput>
    /**
     * Filter which Rols to update
     */
    where?: RolWhereInput
    /**
     * Limit how many Rols to update.
     */
    limit?: number
  }

  /**
   * Rol upsert
   */
  export type RolUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rol
     */
    select?: RolSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rol
     */
    omit?: RolOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RolInclude<ExtArgs> | null
    /**
     * The filter to search for the Rol to update in case it exists.
     */
    where: RolWhereUniqueInput
    /**
     * In case the Rol found by the `where` argument doesn't exist, create a new Rol with this data.
     */
    create: XOR<RolCreateInput, RolUncheckedCreateInput>
    /**
     * In case the Rol was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RolUpdateInput, RolUncheckedUpdateInput>
  }

  /**
   * Rol delete
   */
  export type RolDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rol
     */
    select?: RolSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rol
     */
    omit?: RolOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RolInclude<ExtArgs> | null
    /**
     * Filter which Rol to delete.
     */
    where: RolWhereUniqueInput
  }

  /**
   * Rol deleteMany
   */
  export type RolDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Rols to delete
     */
    where?: RolWhereInput
    /**
     * Limit how many Rols to delete.
     */
    limit?: number
  }

  /**
   * Rol.usuarios
   */
  export type Rol$usuariosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    where?: UsuarioWhereInput
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    cursor?: UsuarioWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UsuarioScalarFieldEnum | UsuarioScalarFieldEnum[]
  }

  /**
   * Rol without action
   */
  export type RolDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rol
     */
    select?: RolSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rol
     */
    omit?: RolOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RolInclude<ExtArgs> | null
  }


  /**
   * Model Usuario
   */

  export type AggregateUsuario = {
    _count: UsuarioCountAggregateOutputType | null
    _avg: UsuarioAvgAggregateOutputType | null
    _sum: UsuarioSumAggregateOutputType | null
    _min: UsuarioMinAggregateOutputType | null
    _max: UsuarioMaxAggregateOutputType | null
  }

  export type UsuarioAvgAggregateOutputType = {
    id: number | null
    rolId: number | null
  }

  export type UsuarioSumAggregateOutputType = {
    id: number | null
    rolId: number | null
  }

  export type UsuarioMinAggregateOutputType = {
    id: number | null
    nombre: string | null
    email: string | null
    passwordHash: string | null
    rolId: number | null
    creadoEn: Date | null
  }

  export type UsuarioMaxAggregateOutputType = {
    id: number | null
    nombre: string | null
    email: string | null
    passwordHash: string | null
    rolId: number | null
    creadoEn: Date | null
  }

  export type UsuarioCountAggregateOutputType = {
    id: number
    nombre: number
    email: number
    passwordHash: number
    rolId: number
    creadoEn: number
    _all: number
  }


  export type UsuarioAvgAggregateInputType = {
    id?: true
    rolId?: true
  }

  export type UsuarioSumAggregateInputType = {
    id?: true
    rolId?: true
  }

  export type UsuarioMinAggregateInputType = {
    id?: true
    nombre?: true
    email?: true
    passwordHash?: true
    rolId?: true
    creadoEn?: true
  }

  export type UsuarioMaxAggregateInputType = {
    id?: true
    nombre?: true
    email?: true
    passwordHash?: true
    rolId?: true
    creadoEn?: true
  }

  export type UsuarioCountAggregateInputType = {
    id?: true
    nombre?: true
    email?: true
    passwordHash?: true
    rolId?: true
    creadoEn?: true
    _all?: true
  }

  export type UsuarioAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Usuario to aggregate.
     */
    where?: UsuarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Usuarios to fetch.
     */
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UsuarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Usuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Usuarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Usuarios
    **/
    _count?: true | UsuarioCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UsuarioAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UsuarioSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UsuarioMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UsuarioMaxAggregateInputType
  }

  export type GetUsuarioAggregateType<T extends UsuarioAggregateArgs> = {
        [P in keyof T & keyof AggregateUsuario]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUsuario[P]>
      : GetScalarType<T[P], AggregateUsuario[P]>
  }




  export type UsuarioGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UsuarioWhereInput
    orderBy?: UsuarioOrderByWithAggregationInput | UsuarioOrderByWithAggregationInput[]
    by: UsuarioScalarFieldEnum[] | UsuarioScalarFieldEnum
    having?: UsuarioScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UsuarioCountAggregateInputType | true
    _avg?: UsuarioAvgAggregateInputType
    _sum?: UsuarioSumAggregateInputType
    _min?: UsuarioMinAggregateInputType
    _max?: UsuarioMaxAggregateInputType
  }

  export type UsuarioGroupByOutputType = {
    id: number
    nombre: string
    email: string
    passwordHash: string
    rolId: number
    creadoEn: Date
    _count: UsuarioCountAggregateOutputType | null
    _avg: UsuarioAvgAggregateOutputType | null
    _sum: UsuarioSumAggregateOutputType | null
    _min: UsuarioMinAggregateOutputType | null
    _max: UsuarioMaxAggregateOutputType | null
  }

  type GetUsuarioGroupByPayload<T extends UsuarioGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UsuarioGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UsuarioGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UsuarioGroupByOutputType[P]>
            : GetScalarType<T[P], UsuarioGroupByOutputType[P]>
        }
      >
    >


  export type UsuarioSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    email?: boolean
    passwordHash?: boolean
    rolId?: boolean
    creadoEn?: boolean
    rol?: boolean | RolDefaultArgs<ExtArgs>
    tokens?: boolean | Usuario$tokensArgs<ExtArgs>
    clientes?: boolean | Usuario$clientesArgs<ExtArgs>
    bitacoras?: boolean | Usuario$bitacorasArgs<ExtArgs>
    _count?: boolean | UsuarioCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["usuario"]>

  export type UsuarioSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    email?: boolean
    passwordHash?: boolean
    rolId?: boolean
    creadoEn?: boolean
    rol?: boolean | RolDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["usuario"]>

  export type UsuarioSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    email?: boolean
    passwordHash?: boolean
    rolId?: boolean
    creadoEn?: boolean
    rol?: boolean | RolDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["usuario"]>

  export type UsuarioSelectScalar = {
    id?: boolean
    nombre?: boolean
    email?: boolean
    passwordHash?: boolean
    rolId?: boolean
    creadoEn?: boolean
  }

  export type UsuarioOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nombre" | "email" | "passwordHash" | "rolId" | "creadoEn", ExtArgs["result"]["usuario"]>
  export type UsuarioInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    rol?: boolean | RolDefaultArgs<ExtArgs>
    tokens?: boolean | Usuario$tokensArgs<ExtArgs>
    clientes?: boolean | Usuario$clientesArgs<ExtArgs>
    bitacoras?: boolean | Usuario$bitacorasArgs<ExtArgs>
    _count?: boolean | UsuarioCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UsuarioIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    rol?: boolean | RolDefaultArgs<ExtArgs>
  }
  export type UsuarioIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    rol?: boolean | RolDefaultArgs<ExtArgs>
  }

  export type $UsuarioPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Usuario"
    objects: {
      rol: Prisma.$RolPayload<ExtArgs>
      tokens: Prisma.$RefreshTokenPayload<ExtArgs>[]
      clientes: Prisma.$UsuarioClientePayload<ExtArgs>[]
      bitacoras: Prisma.$BitacoraEstadoPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      nombre: string
      email: string
      passwordHash: string
      rolId: number
      creadoEn: Date
    }, ExtArgs["result"]["usuario"]>
    composites: {}
  }

  type UsuarioGetPayload<S extends boolean | null | undefined | UsuarioDefaultArgs> = $Result.GetResult<Prisma.$UsuarioPayload, S>

  type UsuarioCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UsuarioFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UsuarioCountAggregateInputType | true
    }

  export interface UsuarioDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Usuario'], meta: { name: 'Usuario' } }
    /**
     * Find zero or one Usuario that matches the filter.
     * @param {UsuarioFindUniqueArgs} args - Arguments to find a Usuario
     * @example
     * // Get one Usuario
     * const usuario = await prisma.usuario.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UsuarioFindUniqueArgs>(args: SelectSubset<T, UsuarioFindUniqueArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Usuario that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UsuarioFindUniqueOrThrowArgs} args - Arguments to find a Usuario
     * @example
     * // Get one Usuario
     * const usuario = await prisma.usuario.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UsuarioFindUniqueOrThrowArgs>(args: SelectSubset<T, UsuarioFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Usuario that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioFindFirstArgs} args - Arguments to find a Usuario
     * @example
     * // Get one Usuario
     * const usuario = await prisma.usuario.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UsuarioFindFirstArgs>(args?: SelectSubset<T, UsuarioFindFirstArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Usuario that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioFindFirstOrThrowArgs} args - Arguments to find a Usuario
     * @example
     * // Get one Usuario
     * const usuario = await prisma.usuario.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UsuarioFindFirstOrThrowArgs>(args?: SelectSubset<T, UsuarioFindFirstOrThrowArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Usuarios that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Usuarios
     * const usuarios = await prisma.usuario.findMany()
     * 
     * // Get first 10 Usuarios
     * const usuarios = await prisma.usuario.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const usuarioWithIdOnly = await prisma.usuario.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UsuarioFindManyArgs>(args?: SelectSubset<T, UsuarioFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Usuario.
     * @param {UsuarioCreateArgs} args - Arguments to create a Usuario.
     * @example
     * // Create one Usuario
     * const Usuario = await prisma.usuario.create({
     *   data: {
     *     // ... data to create a Usuario
     *   }
     * })
     * 
     */
    create<T extends UsuarioCreateArgs>(args: SelectSubset<T, UsuarioCreateArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Usuarios.
     * @param {UsuarioCreateManyArgs} args - Arguments to create many Usuarios.
     * @example
     * // Create many Usuarios
     * const usuario = await prisma.usuario.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UsuarioCreateManyArgs>(args?: SelectSubset<T, UsuarioCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Usuarios and returns the data saved in the database.
     * @param {UsuarioCreateManyAndReturnArgs} args - Arguments to create many Usuarios.
     * @example
     * // Create many Usuarios
     * const usuario = await prisma.usuario.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Usuarios and only return the `id`
     * const usuarioWithIdOnly = await prisma.usuario.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UsuarioCreateManyAndReturnArgs>(args?: SelectSubset<T, UsuarioCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Usuario.
     * @param {UsuarioDeleteArgs} args - Arguments to delete one Usuario.
     * @example
     * // Delete one Usuario
     * const Usuario = await prisma.usuario.delete({
     *   where: {
     *     // ... filter to delete one Usuario
     *   }
     * })
     * 
     */
    delete<T extends UsuarioDeleteArgs>(args: SelectSubset<T, UsuarioDeleteArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Usuario.
     * @param {UsuarioUpdateArgs} args - Arguments to update one Usuario.
     * @example
     * // Update one Usuario
     * const usuario = await prisma.usuario.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UsuarioUpdateArgs>(args: SelectSubset<T, UsuarioUpdateArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Usuarios.
     * @param {UsuarioDeleteManyArgs} args - Arguments to filter Usuarios to delete.
     * @example
     * // Delete a few Usuarios
     * const { count } = await prisma.usuario.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UsuarioDeleteManyArgs>(args?: SelectSubset<T, UsuarioDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Usuarios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Usuarios
     * const usuario = await prisma.usuario.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UsuarioUpdateManyArgs>(args: SelectSubset<T, UsuarioUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Usuarios and returns the data updated in the database.
     * @param {UsuarioUpdateManyAndReturnArgs} args - Arguments to update many Usuarios.
     * @example
     * // Update many Usuarios
     * const usuario = await prisma.usuario.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Usuarios and only return the `id`
     * const usuarioWithIdOnly = await prisma.usuario.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UsuarioUpdateManyAndReturnArgs>(args: SelectSubset<T, UsuarioUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Usuario.
     * @param {UsuarioUpsertArgs} args - Arguments to update or create a Usuario.
     * @example
     * // Update or create a Usuario
     * const usuario = await prisma.usuario.upsert({
     *   create: {
     *     // ... data to create a Usuario
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Usuario we want to update
     *   }
     * })
     */
    upsert<T extends UsuarioUpsertArgs>(args: SelectSubset<T, UsuarioUpsertArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Usuarios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioCountArgs} args - Arguments to filter Usuarios to count.
     * @example
     * // Count the number of Usuarios
     * const count = await prisma.usuario.count({
     *   where: {
     *     // ... the filter for the Usuarios we want to count
     *   }
     * })
    **/
    count<T extends UsuarioCountArgs>(
      args?: Subset<T, UsuarioCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UsuarioCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Usuario.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UsuarioAggregateArgs>(args: Subset<T, UsuarioAggregateArgs>): Prisma.PrismaPromise<GetUsuarioAggregateType<T>>

    /**
     * Group by Usuario.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UsuarioGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UsuarioGroupByArgs['orderBy'] }
        : { orderBy?: UsuarioGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UsuarioGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUsuarioGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Usuario model
   */
  readonly fields: UsuarioFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Usuario.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UsuarioClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    rol<T extends RolDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RolDefaultArgs<ExtArgs>>): Prisma__RolClient<$Result.GetResult<Prisma.$RolPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    tokens<T extends Usuario$tokensArgs<ExtArgs> = {}>(args?: Subset<T, Usuario$tokensArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    clientes<T extends Usuario$clientesArgs<ExtArgs> = {}>(args?: Subset<T, Usuario$clientesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsuarioClientePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    bitacoras<T extends Usuario$bitacorasArgs<ExtArgs> = {}>(args?: Subset<T, Usuario$bitacorasArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BitacoraEstadoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Usuario model
   */
  interface UsuarioFieldRefs {
    readonly id: FieldRef<"Usuario", 'Int'>
    readonly nombre: FieldRef<"Usuario", 'String'>
    readonly email: FieldRef<"Usuario", 'String'>
    readonly passwordHash: FieldRef<"Usuario", 'String'>
    readonly rolId: FieldRef<"Usuario", 'Int'>
    readonly creadoEn: FieldRef<"Usuario", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Usuario findUnique
   */
  export type UsuarioFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuario to fetch.
     */
    where: UsuarioWhereUniqueInput
  }

  /**
   * Usuario findUniqueOrThrow
   */
  export type UsuarioFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuario to fetch.
     */
    where: UsuarioWhereUniqueInput
  }

  /**
   * Usuario findFirst
   */
  export type UsuarioFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuario to fetch.
     */
    where?: UsuarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Usuarios to fetch.
     */
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Usuarios.
     */
    cursor?: UsuarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Usuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Usuarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Usuarios.
     */
    distinct?: UsuarioScalarFieldEnum | UsuarioScalarFieldEnum[]
  }

  /**
   * Usuario findFirstOrThrow
   */
  export type UsuarioFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuario to fetch.
     */
    where?: UsuarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Usuarios to fetch.
     */
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Usuarios.
     */
    cursor?: UsuarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Usuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Usuarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Usuarios.
     */
    distinct?: UsuarioScalarFieldEnum | UsuarioScalarFieldEnum[]
  }

  /**
   * Usuario findMany
   */
  export type UsuarioFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuarios to fetch.
     */
    where?: UsuarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Usuarios to fetch.
     */
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Usuarios.
     */
    cursor?: UsuarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Usuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Usuarios.
     */
    skip?: number
    distinct?: UsuarioScalarFieldEnum | UsuarioScalarFieldEnum[]
  }

  /**
   * Usuario create
   */
  export type UsuarioCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * The data needed to create a Usuario.
     */
    data: XOR<UsuarioCreateInput, UsuarioUncheckedCreateInput>
  }

  /**
   * Usuario createMany
   */
  export type UsuarioCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Usuarios.
     */
    data: UsuarioCreateManyInput | UsuarioCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Usuario createManyAndReturn
   */
  export type UsuarioCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * The data used to create many Usuarios.
     */
    data: UsuarioCreateManyInput | UsuarioCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Usuario update
   */
  export type UsuarioUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * The data needed to update a Usuario.
     */
    data: XOR<UsuarioUpdateInput, UsuarioUncheckedUpdateInput>
    /**
     * Choose, which Usuario to update.
     */
    where: UsuarioWhereUniqueInput
  }

  /**
   * Usuario updateMany
   */
  export type UsuarioUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Usuarios.
     */
    data: XOR<UsuarioUpdateManyMutationInput, UsuarioUncheckedUpdateManyInput>
    /**
     * Filter which Usuarios to update
     */
    where?: UsuarioWhereInput
    /**
     * Limit how many Usuarios to update.
     */
    limit?: number
  }

  /**
   * Usuario updateManyAndReturn
   */
  export type UsuarioUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * The data used to update Usuarios.
     */
    data: XOR<UsuarioUpdateManyMutationInput, UsuarioUncheckedUpdateManyInput>
    /**
     * Filter which Usuarios to update
     */
    where?: UsuarioWhereInput
    /**
     * Limit how many Usuarios to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Usuario upsert
   */
  export type UsuarioUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * The filter to search for the Usuario to update in case it exists.
     */
    where: UsuarioWhereUniqueInput
    /**
     * In case the Usuario found by the `where` argument doesn't exist, create a new Usuario with this data.
     */
    create: XOR<UsuarioCreateInput, UsuarioUncheckedCreateInput>
    /**
     * In case the Usuario was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UsuarioUpdateInput, UsuarioUncheckedUpdateInput>
  }

  /**
   * Usuario delete
   */
  export type UsuarioDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter which Usuario to delete.
     */
    where: UsuarioWhereUniqueInput
  }

  /**
   * Usuario deleteMany
   */
  export type UsuarioDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Usuarios to delete
     */
    where?: UsuarioWhereInput
    /**
     * Limit how many Usuarios to delete.
     */
    limit?: number
  }

  /**
   * Usuario.tokens
   */
  export type Usuario$tokensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RefreshToken
     */
    omit?: RefreshTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    where?: RefreshTokenWhereInput
    orderBy?: RefreshTokenOrderByWithRelationInput | RefreshTokenOrderByWithRelationInput[]
    cursor?: RefreshTokenWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RefreshTokenScalarFieldEnum | RefreshTokenScalarFieldEnum[]
  }

  /**
   * Usuario.clientes
   */
  export type Usuario$clientesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsuarioCliente
     */
    select?: UsuarioClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UsuarioCliente
     */
    omit?: UsuarioClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioClienteInclude<ExtArgs> | null
    where?: UsuarioClienteWhereInput
    orderBy?: UsuarioClienteOrderByWithRelationInput | UsuarioClienteOrderByWithRelationInput[]
    cursor?: UsuarioClienteWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UsuarioClienteScalarFieldEnum | UsuarioClienteScalarFieldEnum[]
  }

  /**
   * Usuario.bitacoras
   */
  export type Usuario$bitacorasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BitacoraEstado
     */
    select?: BitacoraEstadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BitacoraEstado
     */
    omit?: BitacoraEstadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BitacoraEstadoInclude<ExtArgs> | null
    where?: BitacoraEstadoWhereInput
    orderBy?: BitacoraEstadoOrderByWithRelationInput | BitacoraEstadoOrderByWithRelationInput[]
    cursor?: BitacoraEstadoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BitacoraEstadoScalarFieldEnum | BitacoraEstadoScalarFieldEnum[]
  }

  /**
   * Usuario without action
   */
  export type UsuarioDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
  }


  /**
   * Model RefreshToken
   */

  export type AggregateRefreshToken = {
    _count: RefreshTokenCountAggregateOutputType | null
    _avg: RefreshTokenAvgAggregateOutputType | null
    _sum: RefreshTokenSumAggregateOutputType | null
    _min: RefreshTokenMinAggregateOutputType | null
    _max: RefreshTokenMaxAggregateOutputType | null
  }

  export type RefreshTokenAvgAggregateOutputType = {
    id: number | null
    usuarioId: number | null
  }

  export type RefreshTokenSumAggregateOutputType = {
    id: number | null
    usuarioId: number | null
  }

  export type RefreshTokenMinAggregateOutputType = {
    id: number | null
    usuarioId: number | null
    tokenHash: string | null
    caducaEn: Date | null
  }

  export type RefreshTokenMaxAggregateOutputType = {
    id: number | null
    usuarioId: number | null
    tokenHash: string | null
    caducaEn: Date | null
  }

  export type RefreshTokenCountAggregateOutputType = {
    id: number
    usuarioId: number
    tokenHash: number
    caducaEn: number
    _all: number
  }


  export type RefreshTokenAvgAggregateInputType = {
    id?: true
    usuarioId?: true
  }

  export type RefreshTokenSumAggregateInputType = {
    id?: true
    usuarioId?: true
  }

  export type RefreshTokenMinAggregateInputType = {
    id?: true
    usuarioId?: true
    tokenHash?: true
    caducaEn?: true
  }

  export type RefreshTokenMaxAggregateInputType = {
    id?: true
    usuarioId?: true
    tokenHash?: true
    caducaEn?: true
  }

  export type RefreshTokenCountAggregateInputType = {
    id?: true
    usuarioId?: true
    tokenHash?: true
    caducaEn?: true
    _all?: true
  }

  export type RefreshTokenAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RefreshToken to aggregate.
     */
    where?: RefreshTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RefreshTokens to fetch.
     */
    orderBy?: RefreshTokenOrderByWithRelationInput | RefreshTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RefreshTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RefreshTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RefreshTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RefreshTokens
    **/
    _count?: true | RefreshTokenCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RefreshTokenAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RefreshTokenSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RefreshTokenMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RefreshTokenMaxAggregateInputType
  }

  export type GetRefreshTokenAggregateType<T extends RefreshTokenAggregateArgs> = {
        [P in keyof T & keyof AggregateRefreshToken]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRefreshToken[P]>
      : GetScalarType<T[P], AggregateRefreshToken[P]>
  }




  export type RefreshTokenGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RefreshTokenWhereInput
    orderBy?: RefreshTokenOrderByWithAggregationInput | RefreshTokenOrderByWithAggregationInput[]
    by: RefreshTokenScalarFieldEnum[] | RefreshTokenScalarFieldEnum
    having?: RefreshTokenScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RefreshTokenCountAggregateInputType | true
    _avg?: RefreshTokenAvgAggregateInputType
    _sum?: RefreshTokenSumAggregateInputType
    _min?: RefreshTokenMinAggregateInputType
    _max?: RefreshTokenMaxAggregateInputType
  }

  export type RefreshTokenGroupByOutputType = {
    id: number
    usuarioId: number
    tokenHash: string
    caducaEn: Date
    _count: RefreshTokenCountAggregateOutputType | null
    _avg: RefreshTokenAvgAggregateOutputType | null
    _sum: RefreshTokenSumAggregateOutputType | null
    _min: RefreshTokenMinAggregateOutputType | null
    _max: RefreshTokenMaxAggregateOutputType | null
  }

  type GetRefreshTokenGroupByPayload<T extends RefreshTokenGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RefreshTokenGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RefreshTokenGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RefreshTokenGroupByOutputType[P]>
            : GetScalarType<T[P], RefreshTokenGroupByOutputType[P]>
        }
      >
    >


  export type RefreshTokenSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    usuarioId?: boolean
    tokenHash?: boolean
    caducaEn?: boolean
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["refreshToken"]>

  export type RefreshTokenSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    usuarioId?: boolean
    tokenHash?: boolean
    caducaEn?: boolean
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["refreshToken"]>

  export type RefreshTokenSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    usuarioId?: boolean
    tokenHash?: boolean
    caducaEn?: boolean
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["refreshToken"]>

  export type RefreshTokenSelectScalar = {
    id?: boolean
    usuarioId?: boolean
    tokenHash?: boolean
    caducaEn?: boolean
  }

  export type RefreshTokenOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "usuarioId" | "tokenHash" | "caducaEn", ExtArgs["result"]["refreshToken"]>
  export type RefreshTokenInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
  }
  export type RefreshTokenIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
  }
  export type RefreshTokenIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
  }

  export type $RefreshTokenPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RefreshToken"
    objects: {
      usuario: Prisma.$UsuarioPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      usuarioId: number
      tokenHash: string
      caducaEn: Date
    }, ExtArgs["result"]["refreshToken"]>
    composites: {}
  }

  type RefreshTokenGetPayload<S extends boolean | null | undefined | RefreshTokenDefaultArgs> = $Result.GetResult<Prisma.$RefreshTokenPayload, S>

  type RefreshTokenCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RefreshTokenFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RefreshTokenCountAggregateInputType | true
    }

  export interface RefreshTokenDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RefreshToken'], meta: { name: 'RefreshToken' } }
    /**
     * Find zero or one RefreshToken that matches the filter.
     * @param {RefreshTokenFindUniqueArgs} args - Arguments to find a RefreshToken
     * @example
     * // Get one RefreshToken
     * const refreshToken = await prisma.refreshToken.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RefreshTokenFindUniqueArgs>(args: SelectSubset<T, RefreshTokenFindUniqueArgs<ExtArgs>>): Prisma__RefreshTokenClient<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one RefreshToken that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RefreshTokenFindUniqueOrThrowArgs} args - Arguments to find a RefreshToken
     * @example
     * // Get one RefreshToken
     * const refreshToken = await prisma.refreshToken.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RefreshTokenFindUniqueOrThrowArgs>(args: SelectSubset<T, RefreshTokenFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RefreshTokenClient<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RefreshToken that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefreshTokenFindFirstArgs} args - Arguments to find a RefreshToken
     * @example
     * // Get one RefreshToken
     * const refreshToken = await prisma.refreshToken.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RefreshTokenFindFirstArgs>(args?: SelectSubset<T, RefreshTokenFindFirstArgs<ExtArgs>>): Prisma__RefreshTokenClient<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RefreshToken that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefreshTokenFindFirstOrThrowArgs} args - Arguments to find a RefreshToken
     * @example
     * // Get one RefreshToken
     * const refreshToken = await prisma.refreshToken.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RefreshTokenFindFirstOrThrowArgs>(args?: SelectSubset<T, RefreshTokenFindFirstOrThrowArgs<ExtArgs>>): Prisma__RefreshTokenClient<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more RefreshTokens that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefreshTokenFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RefreshTokens
     * const refreshTokens = await prisma.refreshToken.findMany()
     * 
     * // Get first 10 RefreshTokens
     * const refreshTokens = await prisma.refreshToken.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const refreshTokenWithIdOnly = await prisma.refreshToken.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RefreshTokenFindManyArgs>(args?: SelectSubset<T, RefreshTokenFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a RefreshToken.
     * @param {RefreshTokenCreateArgs} args - Arguments to create a RefreshToken.
     * @example
     * // Create one RefreshToken
     * const RefreshToken = await prisma.refreshToken.create({
     *   data: {
     *     // ... data to create a RefreshToken
     *   }
     * })
     * 
     */
    create<T extends RefreshTokenCreateArgs>(args: SelectSubset<T, RefreshTokenCreateArgs<ExtArgs>>): Prisma__RefreshTokenClient<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many RefreshTokens.
     * @param {RefreshTokenCreateManyArgs} args - Arguments to create many RefreshTokens.
     * @example
     * // Create many RefreshTokens
     * const refreshToken = await prisma.refreshToken.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RefreshTokenCreateManyArgs>(args?: SelectSubset<T, RefreshTokenCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many RefreshTokens and returns the data saved in the database.
     * @param {RefreshTokenCreateManyAndReturnArgs} args - Arguments to create many RefreshTokens.
     * @example
     * // Create many RefreshTokens
     * const refreshToken = await prisma.refreshToken.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many RefreshTokens and only return the `id`
     * const refreshTokenWithIdOnly = await prisma.refreshToken.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RefreshTokenCreateManyAndReturnArgs>(args?: SelectSubset<T, RefreshTokenCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a RefreshToken.
     * @param {RefreshTokenDeleteArgs} args - Arguments to delete one RefreshToken.
     * @example
     * // Delete one RefreshToken
     * const RefreshToken = await prisma.refreshToken.delete({
     *   where: {
     *     // ... filter to delete one RefreshToken
     *   }
     * })
     * 
     */
    delete<T extends RefreshTokenDeleteArgs>(args: SelectSubset<T, RefreshTokenDeleteArgs<ExtArgs>>): Prisma__RefreshTokenClient<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one RefreshToken.
     * @param {RefreshTokenUpdateArgs} args - Arguments to update one RefreshToken.
     * @example
     * // Update one RefreshToken
     * const refreshToken = await prisma.refreshToken.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RefreshTokenUpdateArgs>(args: SelectSubset<T, RefreshTokenUpdateArgs<ExtArgs>>): Prisma__RefreshTokenClient<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more RefreshTokens.
     * @param {RefreshTokenDeleteManyArgs} args - Arguments to filter RefreshTokens to delete.
     * @example
     * // Delete a few RefreshTokens
     * const { count } = await prisma.refreshToken.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RefreshTokenDeleteManyArgs>(args?: SelectSubset<T, RefreshTokenDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RefreshTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefreshTokenUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RefreshTokens
     * const refreshToken = await prisma.refreshToken.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RefreshTokenUpdateManyArgs>(args: SelectSubset<T, RefreshTokenUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RefreshTokens and returns the data updated in the database.
     * @param {RefreshTokenUpdateManyAndReturnArgs} args - Arguments to update many RefreshTokens.
     * @example
     * // Update many RefreshTokens
     * const refreshToken = await prisma.refreshToken.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more RefreshTokens and only return the `id`
     * const refreshTokenWithIdOnly = await prisma.refreshToken.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends RefreshTokenUpdateManyAndReturnArgs>(args: SelectSubset<T, RefreshTokenUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one RefreshToken.
     * @param {RefreshTokenUpsertArgs} args - Arguments to update or create a RefreshToken.
     * @example
     * // Update or create a RefreshToken
     * const refreshToken = await prisma.refreshToken.upsert({
     *   create: {
     *     // ... data to create a RefreshToken
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RefreshToken we want to update
     *   }
     * })
     */
    upsert<T extends RefreshTokenUpsertArgs>(args: SelectSubset<T, RefreshTokenUpsertArgs<ExtArgs>>): Prisma__RefreshTokenClient<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of RefreshTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefreshTokenCountArgs} args - Arguments to filter RefreshTokens to count.
     * @example
     * // Count the number of RefreshTokens
     * const count = await prisma.refreshToken.count({
     *   where: {
     *     // ... the filter for the RefreshTokens we want to count
     *   }
     * })
    **/
    count<T extends RefreshTokenCountArgs>(
      args?: Subset<T, RefreshTokenCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RefreshTokenCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RefreshToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefreshTokenAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RefreshTokenAggregateArgs>(args: Subset<T, RefreshTokenAggregateArgs>): Prisma.PrismaPromise<GetRefreshTokenAggregateType<T>>

    /**
     * Group by RefreshToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefreshTokenGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RefreshTokenGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RefreshTokenGroupByArgs['orderBy'] }
        : { orderBy?: RefreshTokenGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RefreshTokenGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRefreshTokenGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RefreshToken model
   */
  readonly fields: RefreshTokenFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RefreshToken.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RefreshTokenClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    usuario<T extends UsuarioDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UsuarioDefaultArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the RefreshToken model
   */
  interface RefreshTokenFieldRefs {
    readonly id: FieldRef<"RefreshToken", 'Int'>
    readonly usuarioId: FieldRef<"RefreshToken", 'Int'>
    readonly tokenHash: FieldRef<"RefreshToken", 'String'>
    readonly caducaEn: FieldRef<"RefreshToken", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * RefreshToken findUnique
   */
  export type RefreshTokenFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RefreshToken
     */
    omit?: RefreshTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * Filter, which RefreshToken to fetch.
     */
    where: RefreshTokenWhereUniqueInput
  }

  /**
   * RefreshToken findUniqueOrThrow
   */
  export type RefreshTokenFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RefreshToken
     */
    omit?: RefreshTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * Filter, which RefreshToken to fetch.
     */
    where: RefreshTokenWhereUniqueInput
  }

  /**
   * RefreshToken findFirst
   */
  export type RefreshTokenFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RefreshToken
     */
    omit?: RefreshTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * Filter, which RefreshToken to fetch.
     */
    where?: RefreshTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RefreshTokens to fetch.
     */
    orderBy?: RefreshTokenOrderByWithRelationInput | RefreshTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RefreshTokens.
     */
    cursor?: RefreshTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RefreshTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RefreshTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RefreshTokens.
     */
    distinct?: RefreshTokenScalarFieldEnum | RefreshTokenScalarFieldEnum[]
  }

  /**
   * RefreshToken findFirstOrThrow
   */
  export type RefreshTokenFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RefreshToken
     */
    omit?: RefreshTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * Filter, which RefreshToken to fetch.
     */
    where?: RefreshTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RefreshTokens to fetch.
     */
    orderBy?: RefreshTokenOrderByWithRelationInput | RefreshTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RefreshTokens.
     */
    cursor?: RefreshTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RefreshTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RefreshTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RefreshTokens.
     */
    distinct?: RefreshTokenScalarFieldEnum | RefreshTokenScalarFieldEnum[]
  }

  /**
   * RefreshToken findMany
   */
  export type RefreshTokenFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RefreshToken
     */
    omit?: RefreshTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * Filter, which RefreshTokens to fetch.
     */
    where?: RefreshTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RefreshTokens to fetch.
     */
    orderBy?: RefreshTokenOrderByWithRelationInput | RefreshTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RefreshTokens.
     */
    cursor?: RefreshTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RefreshTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RefreshTokens.
     */
    skip?: number
    distinct?: RefreshTokenScalarFieldEnum | RefreshTokenScalarFieldEnum[]
  }

  /**
   * RefreshToken create
   */
  export type RefreshTokenCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RefreshToken
     */
    omit?: RefreshTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * The data needed to create a RefreshToken.
     */
    data: XOR<RefreshTokenCreateInput, RefreshTokenUncheckedCreateInput>
  }

  /**
   * RefreshToken createMany
   */
  export type RefreshTokenCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RefreshTokens.
     */
    data: RefreshTokenCreateManyInput | RefreshTokenCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RefreshToken createManyAndReturn
   */
  export type RefreshTokenCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RefreshToken
     */
    omit?: RefreshTokenOmit<ExtArgs> | null
    /**
     * The data used to create many RefreshTokens.
     */
    data: RefreshTokenCreateManyInput | RefreshTokenCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * RefreshToken update
   */
  export type RefreshTokenUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RefreshToken
     */
    omit?: RefreshTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * The data needed to update a RefreshToken.
     */
    data: XOR<RefreshTokenUpdateInput, RefreshTokenUncheckedUpdateInput>
    /**
     * Choose, which RefreshToken to update.
     */
    where: RefreshTokenWhereUniqueInput
  }

  /**
   * RefreshToken updateMany
   */
  export type RefreshTokenUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RefreshTokens.
     */
    data: XOR<RefreshTokenUpdateManyMutationInput, RefreshTokenUncheckedUpdateManyInput>
    /**
     * Filter which RefreshTokens to update
     */
    where?: RefreshTokenWhereInput
    /**
     * Limit how many RefreshTokens to update.
     */
    limit?: number
  }

  /**
   * RefreshToken updateManyAndReturn
   */
  export type RefreshTokenUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RefreshToken
     */
    omit?: RefreshTokenOmit<ExtArgs> | null
    /**
     * The data used to update RefreshTokens.
     */
    data: XOR<RefreshTokenUpdateManyMutationInput, RefreshTokenUncheckedUpdateManyInput>
    /**
     * Filter which RefreshTokens to update
     */
    where?: RefreshTokenWhereInput
    /**
     * Limit how many RefreshTokens to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * RefreshToken upsert
   */
  export type RefreshTokenUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RefreshToken
     */
    omit?: RefreshTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * The filter to search for the RefreshToken to update in case it exists.
     */
    where: RefreshTokenWhereUniqueInput
    /**
     * In case the RefreshToken found by the `where` argument doesn't exist, create a new RefreshToken with this data.
     */
    create: XOR<RefreshTokenCreateInput, RefreshTokenUncheckedCreateInput>
    /**
     * In case the RefreshToken was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RefreshTokenUpdateInput, RefreshTokenUncheckedUpdateInput>
  }

  /**
   * RefreshToken delete
   */
  export type RefreshTokenDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RefreshToken
     */
    omit?: RefreshTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * Filter which RefreshToken to delete.
     */
    where: RefreshTokenWhereUniqueInput
  }

  /**
   * RefreshToken deleteMany
   */
  export type RefreshTokenDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RefreshTokens to delete
     */
    where?: RefreshTokenWhereInput
    /**
     * Limit how many RefreshTokens to delete.
     */
    limit?: number
  }

  /**
   * RefreshToken without action
   */
  export type RefreshTokenDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RefreshToken
     */
    omit?: RefreshTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
  }


  /**
   * Model Cliente
   */

  export type AggregateCliente = {
    _count: ClienteCountAggregateOutputType | null
    _avg: ClienteAvgAggregateOutputType | null
    _sum: ClienteSumAggregateOutputType | null
    _min: ClienteMinAggregateOutputType | null
    _max: ClienteMaxAggregateOutputType | null
  }

  export type ClienteAvgAggregateOutputType = {
    id: number | null
  }

  export type ClienteSumAggregateOutputType = {
    id: number | null
  }

  export type ClienteMinAggregateOutputType = {
    id: number | null
    nombre: string | null
    nit: string | null
    direccion: string | null
    contactoNombre: string | null
    contactoEmail: string | null
    contactoTel: string | null
    creadoEn: Date | null
  }

  export type ClienteMaxAggregateOutputType = {
    id: number | null
    nombre: string | null
    nit: string | null
    direccion: string | null
    contactoNombre: string | null
    contactoEmail: string | null
    contactoTel: string | null
    creadoEn: Date | null
  }

  export type ClienteCountAggregateOutputType = {
    id: number
    nombre: number
    nit: number
    direccion: number
    contactoNombre: number
    contactoEmail: number
    contactoTel: number
    creadoEn: number
    _all: number
  }


  export type ClienteAvgAggregateInputType = {
    id?: true
  }

  export type ClienteSumAggregateInputType = {
    id?: true
  }

  export type ClienteMinAggregateInputType = {
    id?: true
    nombre?: true
    nit?: true
    direccion?: true
    contactoNombre?: true
    contactoEmail?: true
    contactoTel?: true
    creadoEn?: true
  }

  export type ClienteMaxAggregateInputType = {
    id?: true
    nombre?: true
    nit?: true
    direccion?: true
    contactoNombre?: true
    contactoEmail?: true
    contactoTel?: true
    creadoEn?: true
  }

  export type ClienteCountAggregateInputType = {
    id?: true
    nombre?: true
    nit?: true
    direccion?: true
    contactoNombre?: true
    contactoEmail?: true
    contactoTel?: true
    creadoEn?: true
    _all?: true
  }

  export type ClienteAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Cliente to aggregate.
     */
    where?: ClienteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Clientes to fetch.
     */
    orderBy?: ClienteOrderByWithRelationInput | ClienteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ClienteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Clientes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Clientes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Clientes
    **/
    _count?: true | ClienteCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ClienteAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ClienteSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ClienteMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ClienteMaxAggregateInputType
  }

  export type GetClienteAggregateType<T extends ClienteAggregateArgs> = {
        [P in keyof T & keyof AggregateCliente]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCliente[P]>
      : GetScalarType<T[P], AggregateCliente[P]>
  }




  export type ClienteGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ClienteWhereInput
    orderBy?: ClienteOrderByWithAggregationInput | ClienteOrderByWithAggregationInput[]
    by: ClienteScalarFieldEnum[] | ClienteScalarFieldEnum
    having?: ClienteScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ClienteCountAggregateInputType | true
    _avg?: ClienteAvgAggregateInputType
    _sum?: ClienteSumAggregateInputType
    _min?: ClienteMinAggregateInputType
    _max?: ClienteMaxAggregateInputType
  }

  export type ClienteGroupByOutputType = {
    id: number
    nombre: string
    nit: string | null
    direccion: string | null
    contactoNombre: string | null
    contactoEmail: string | null
    contactoTel: string | null
    creadoEn: Date
    _count: ClienteCountAggregateOutputType | null
    _avg: ClienteAvgAggregateOutputType | null
    _sum: ClienteSumAggregateOutputType | null
    _min: ClienteMinAggregateOutputType | null
    _max: ClienteMaxAggregateOutputType | null
  }

  type GetClienteGroupByPayload<T extends ClienteGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ClienteGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ClienteGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ClienteGroupByOutputType[P]>
            : GetScalarType<T[P], ClienteGroupByOutputType[P]>
        }
      >
    >


  export type ClienteSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    nit?: boolean
    direccion?: boolean
    contactoNombre?: boolean
    contactoEmail?: boolean
    contactoTel?: boolean
    creadoEn?: boolean
    usuarios?: boolean | Cliente$usuariosArgs<ExtArgs>
    requisitos?: boolean | Cliente$requisitosArgs<ExtArgs>
    _count?: boolean | ClienteCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["cliente"]>

  export type ClienteSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    nit?: boolean
    direccion?: boolean
    contactoNombre?: boolean
    contactoEmail?: boolean
    contactoTel?: boolean
    creadoEn?: boolean
  }, ExtArgs["result"]["cliente"]>

  export type ClienteSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    nit?: boolean
    direccion?: boolean
    contactoNombre?: boolean
    contactoEmail?: boolean
    contactoTel?: boolean
    creadoEn?: boolean
  }, ExtArgs["result"]["cliente"]>

  export type ClienteSelectScalar = {
    id?: boolean
    nombre?: boolean
    nit?: boolean
    direccion?: boolean
    contactoNombre?: boolean
    contactoEmail?: boolean
    contactoTel?: boolean
    creadoEn?: boolean
  }

  export type ClienteOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nombre" | "nit" | "direccion" | "contactoNombre" | "contactoEmail" | "contactoTel" | "creadoEn", ExtArgs["result"]["cliente"]>
  export type ClienteInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    usuarios?: boolean | Cliente$usuariosArgs<ExtArgs>
    requisitos?: boolean | Cliente$requisitosArgs<ExtArgs>
    _count?: boolean | ClienteCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ClienteIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type ClienteIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ClientePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Cliente"
    objects: {
      usuarios: Prisma.$UsuarioClientePayload<ExtArgs>[]
      requisitos: Prisma.$RequisitoClientePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      nombre: string
      nit: string | null
      direccion: string | null
      contactoNombre: string | null
      contactoEmail: string | null
      contactoTel: string | null
      creadoEn: Date
    }, ExtArgs["result"]["cliente"]>
    composites: {}
  }

  type ClienteGetPayload<S extends boolean | null | undefined | ClienteDefaultArgs> = $Result.GetResult<Prisma.$ClientePayload, S>

  type ClienteCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ClienteFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ClienteCountAggregateInputType | true
    }

  export interface ClienteDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Cliente'], meta: { name: 'Cliente' } }
    /**
     * Find zero or one Cliente that matches the filter.
     * @param {ClienteFindUniqueArgs} args - Arguments to find a Cliente
     * @example
     * // Get one Cliente
     * const cliente = await prisma.cliente.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ClienteFindUniqueArgs>(args: SelectSubset<T, ClienteFindUniqueArgs<ExtArgs>>): Prisma__ClienteClient<$Result.GetResult<Prisma.$ClientePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Cliente that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ClienteFindUniqueOrThrowArgs} args - Arguments to find a Cliente
     * @example
     * // Get one Cliente
     * const cliente = await prisma.cliente.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ClienteFindUniqueOrThrowArgs>(args: SelectSubset<T, ClienteFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ClienteClient<$Result.GetResult<Prisma.$ClientePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Cliente that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClienteFindFirstArgs} args - Arguments to find a Cliente
     * @example
     * // Get one Cliente
     * const cliente = await prisma.cliente.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ClienteFindFirstArgs>(args?: SelectSubset<T, ClienteFindFirstArgs<ExtArgs>>): Prisma__ClienteClient<$Result.GetResult<Prisma.$ClientePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Cliente that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClienteFindFirstOrThrowArgs} args - Arguments to find a Cliente
     * @example
     * // Get one Cliente
     * const cliente = await prisma.cliente.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ClienteFindFirstOrThrowArgs>(args?: SelectSubset<T, ClienteFindFirstOrThrowArgs<ExtArgs>>): Prisma__ClienteClient<$Result.GetResult<Prisma.$ClientePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Clientes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClienteFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Clientes
     * const clientes = await prisma.cliente.findMany()
     * 
     * // Get first 10 Clientes
     * const clientes = await prisma.cliente.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const clienteWithIdOnly = await prisma.cliente.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ClienteFindManyArgs>(args?: SelectSubset<T, ClienteFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ClientePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Cliente.
     * @param {ClienteCreateArgs} args - Arguments to create a Cliente.
     * @example
     * // Create one Cliente
     * const Cliente = await prisma.cliente.create({
     *   data: {
     *     // ... data to create a Cliente
     *   }
     * })
     * 
     */
    create<T extends ClienteCreateArgs>(args: SelectSubset<T, ClienteCreateArgs<ExtArgs>>): Prisma__ClienteClient<$Result.GetResult<Prisma.$ClientePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Clientes.
     * @param {ClienteCreateManyArgs} args - Arguments to create many Clientes.
     * @example
     * // Create many Clientes
     * const cliente = await prisma.cliente.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ClienteCreateManyArgs>(args?: SelectSubset<T, ClienteCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Clientes and returns the data saved in the database.
     * @param {ClienteCreateManyAndReturnArgs} args - Arguments to create many Clientes.
     * @example
     * // Create many Clientes
     * const cliente = await prisma.cliente.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Clientes and only return the `id`
     * const clienteWithIdOnly = await prisma.cliente.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ClienteCreateManyAndReturnArgs>(args?: SelectSubset<T, ClienteCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ClientePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Cliente.
     * @param {ClienteDeleteArgs} args - Arguments to delete one Cliente.
     * @example
     * // Delete one Cliente
     * const Cliente = await prisma.cliente.delete({
     *   where: {
     *     // ... filter to delete one Cliente
     *   }
     * })
     * 
     */
    delete<T extends ClienteDeleteArgs>(args: SelectSubset<T, ClienteDeleteArgs<ExtArgs>>): Prisma__ClienteClient<$Result.GetResult<Prisma.$ClientePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Cliente.
     * @param {ClienteUpdateArgs} args - Arguments to update one Cliente.
     * @example
     * // Update one Cliente
     * const cliente = await prisma.cliente.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ClienteUpdateArgs>(args: SelectSubset<T, ClienteUpdateArgs<ExtArgs>>): Prisma__ClienteClient<$Result.GetResult<Prisma.$ClientePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Clientes.
     * @param {ClienteDeleteManyArgs} args - Arguments to filter Clientes to delete.
     * @example
     * // Delete a few Clientes
     * const { count } = await prisma.cliente.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ClienteDeleteManyArgs>(args?: SelectSubset<T, ClienteDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Clientes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClienteUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Clientes
     * const cliente = await prisma.cliente.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ClienteUpdateManyArgs>(args: SelectSubset<T, ClienteUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Clientes and returns the data updated in the database.
     * @param {ClienteUpdateManyAndReturnArgs} args - Arguments to update many Clientes.
     * @example
     * // Update many Clientes
     * const cliente = await prisma.cliente.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Clientes and only return the `id`
     * const clienteWithIdOnly = await prisma.cliente.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ClienteUpdateManyAndReturnArgs>(args: SelectSubset<T, ClienteUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ClientePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Cliente.
     * @param {ClienteUpsertArgs} args - Arguments to update or create a Cliente.
     * @example
     * // Update or create a Cliente
     * const cliente = await prisma.cliente.upsert({
     *   create: {
     *     // ... data to create a Cliente
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Cliente we want to update
     *   }
     * })
     */
    upsert<T extends ClienteUpsertArgs>(args: SelectSubset<T, ClienteUpsertArgs<ExtArgs>>): Prisma__ClienteClient<$Result.GetResult<Prisma.$ClientePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Clientes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClienteCountArgs} args - Arguments to filter Clientes to count.
     * @example
     * // Count the number of Clientes
     * const count = await prisma.cliente.count({
     *   where: {
     *     // ... the filter for the Clientes we want to count
     *   }
     * })
    **/
    count<T extends ClienteCountArgs>(
      args?: Subset<T, ClienteCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ClienteCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Cliente.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClienteAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ClienteAggregateArgs>(args: Subset<T, ClienteAggregateArgs>): Prisma.PrismaPromise<GetClienteAggregateType<T>>

    /**
     * Group by Cliente.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClienteGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ClienteGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ClienteGroupByArgs['orderBy'] }
        : { orderBy?: ClienteGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ClienteGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetClienteGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Cliente model
   */
  readonly fields: ClienteFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Cliente.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ClienteClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    usuarios<T extends Cliente$usuariosArgs<ExtArgs> = {}>(args?: Subset<T, Cliente$usuariosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsuarioClientePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    requisitos<T extends Cliente$requisitosArgs<ExtArgs> = {}>(args?: Subset<T, Cliente$requisitosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RequisitoClientePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Cliente model
   */
  interface ClienteFieldRefs {
    readonly id: FieldRef<"Cliente", 'Int'>
    readonly nombre: FieldRef<"Cliente", 'String'>
    readonly nit: FieldRef<"Cliente", 'String'>
    readonly direccion: FieldRef<"Cliente", 'String'>
    readonly contactoNombre: FieldRef<"Cliente", 'String'>
    readonly contactoEmail: FieldRef<"Cliente", 'String'>
    readonly contactoTel: FieldRef<"Cliente", 'String'>
    readonly creadoEn: FieldRef<"Cliente", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Cliente findUnique
   */
  export type ClienteFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cliente
     */
    select?: ClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cliente
     */
    omit?: ClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClienteInclude<ExtArgs> | null
    /**
     * Filter, which Cliente to fetch.
     */
    where: ClienteWhereUniqueInput
  }

  /**
   * Cliente findUniqueOrThrow
   */
  export type ClienteFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cliente
     */
    select?: ClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cliente
     */
    omit?: ClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClienteInclude<ExtArgs> | null
    /**
     * Filter, which Cliente to fetch.
     */
    where: ClienteWhereUniqueInput
  }

  /**
   * Cliente findFirst
   */
  export type ClienteFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cliente
     */
    select?: ClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cliente
     */
    omit?: ClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClienteInclude<ExtArgs> | null
    /**
     * Filter, which Cliente to fetch.
     */
    where?: ClienteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Clientes to fetch.
     */
    orderBy?: ClienteOrderByWithRelationInput | ClienteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Clientes.
     */
    cursor?: ClienteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Clientes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Clientes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Clientes.
     */
    distinct?: ClienteScalarFieldEnum | ClienteScalarFieldEnum[]
  }

  /**
   * Cliente findFirstOrThrow
   */
  export type ClienteFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cliente
     */
    select?: ClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cliente
     */
    omit?: ClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClienteInclude<ExtArgs> | null
    /**
     * Filter, which Cliente to fetch.
     */
    where?: ClienteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Clientes to fetch.
     */
    orderBy?: ClienteOrderByWithRelationInput | ClienteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Clientes.
     */
    cursor?: ClienteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Clientes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Clientes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Clientes.
     */
    distinct?: ClienteScalarFieldEnum | ClienteScalarFieldEnum[]
  }

  /**
   * Cliente findMany
   */
  export type ClienteFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cliente
     */
    select?: ClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cliente
     */
    omit?: ClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClienteInclude<ExtArgs> | null
    /**
     * Filter, which Clientes to fetch.
     */
    where?: ClienteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Clientes to fetch.
     */
    orderBy?: ClienteOrderByWithRelationInput | ClienteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Clientes.
     */
    cursor?: ClienteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Clientes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Clientes.
     */
    skip?: number
    distinct?: ClienteScalarFieldEnum | ClienteScalarFieldEnum[]
  }

  /**
   * Cliente create
   */
  export type ClienteCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cliente
     */
    select?: ClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cliente
     */
    omit?: ClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClienteInclude<ExtArgs> | null
    /**
     * The data needed to create a Cliente.
     */
    data: XOR<ClienteCreateInput, ClienteUncheckedCreateInput>
  }

  /**
   * Cliente createMany
   */
  export type ClienteCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Clientes.
     */
    data: ClienteCreateManyInput | ClienteCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Cliente createManyAndReturn
   */
  export type ClienteCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cliente
     */
    select?: ClienteSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Cliente
     */
    omit?: ClienteOmit<ExtArgs> | null
    /**
     * The data used to create many Clientes.
     */
    data: ClienteCreateManyInput | ClienteCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Cliente update
   */
  export type ClienteUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cliente
     */
    select?: ClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cliente
     */
    omit?: ClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClienteInclude<ExtArgs> | null
    /**
     * The data needed to update a Cliente.
     */
    data: XOR<ClienteUpdateInput, ClienteUncheckedUpdateInput>
    /**
     * Choose, which Cliente to update.
     */
    where: ClienteWhereUniqueInput
  }

  /**
   * Cliente updateMany
   */
  export type ClienteUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Clientes.
     */
    data: XOR<ClienteUpdateManyMutationInput, ClienteUncheckedUpdateManyInput>
    /**
     * Filter which Clientes to update
     */
    where?: ClienteWhereInput
    /**
     * Limit how many Clientes to update.
     */
    limit?: number
  }

  /**
   * Cliente updateManyAndReturn
   */
  export type ClienteUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cliente
     */
    select?: ClienteSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Cliente
     */
    omit?: ClienteOmit<ExtArgs> | null
    /**
     * The data used to update Clientes.
     */
    data: XOR<ClienteUpdateManyMutationInput, ClienteUncheckedUpdateManyInput>
    /**
     * Filter which Clientes to update
     */
    where?: ClienteWhereInput
    /**
     * Limit how many Clientes to update.
     */
    limit?: number
  }

  /**
   * Cliente upsert
   */
  export type ClienteUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cliente
     */
    select?: ClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cliente
     */
    omit?: ClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClienteInclude<ExtArgs> | null
    /**
     * The filter to search for the Cliente to update in case it exists.
     */
    where: ClienteWhereUniqueInput
    /**
     * In case the Cliente found by the `where` argument doesn't exist, create a new Cliente with this data.
     */
    create: XOR<ClienteCreateInput, ClienteUncheckedCreateInput>
    /**
     * In case the Cliente was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ClienteUpdateInput, ClienteUncheckedUpdateInput>
  }

  /**
   * Cliente delete
   */
  export type ClienteDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cliente
     */
    select?: ClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cliente
     */
    omit?: ClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClienteInclude<ExtArgs> | null
    /**
     * Filter which Cliente to delete.
     */
    where: ClienteWhereUniqueInput
  }

  /**
   * Cliente deleteMany
   */
  export type ClienteDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Clientes to delete
     */
    where?: ClienteWhereInput
    /**
     * Limit how many Clientes to delete.
     */
    limit?: number
  }

  /**
   * Cliente.usuarios
   */
  export type Cliente$usuariosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsuarioCliente
     */
    select?: UsuarioClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UsuarioCliente
     */
    omit?: UsuarioClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioClienteInclude<ExtArgs> | null
    where?: UsuarioClienteWhereInput
    orderBy?: UsuarioClienteOrderByWithRelationInput | UsuarioClienteOrderByWithRelationInput[]
    cursor?: UsuarioClienteWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UsuarioClienteScalarFieldEnum | UsuarioClienteScalarFieldEnum[]
  }

  /**
   * Cliente.requisitos
   */
  export type Cliente$requisitosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RequisitoCliente
     */
    select?: RequisitoClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RequisitoCliente
     */
    omit?: RequisitoClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequisitoClienteInclude<ExtArgs> | null
    where?: RequisitoClienteWhereInput
    orderBy?: RequisitoClienteOrderByWithRelationInput | RequisitoClienteOrderByWithRelationInput[]
    cursor?: RequisitoClienteWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RequisitoClienteScalarFieldEnum | RequisitoClienteScalarFieldEnum[]
  }

  /**
   * Cliente without action
   */
  export type ClienteDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cliente
     */
    select?: ClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cliente
     */
    omit?: ClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClienteInclude<ExtArgs> | null
  }


  /**
   * Model UsuarioCliente
   */

  export type AggregateUsuarioCliente = {
    _count: UsuarioClienteCountAggregateOutputType | null
    _avg: UsuarioClienteAvgAggregateOutputType | null
    _sum: UsuarioClienteSumAggregateOutputType | null
    _min: UsuarioClienteMinAggregateOutputType | null
    _max: UsuarioClienteMaxAggregateOutputType | null
  }

  export type UsuarioClienteAvgAggregateOutputType = {
    usuarioId: number | null
    clienteId: number | null
  }

  export type UsuarioClienteSumAggregateOutputType = {
    usuarioId: number | null
    clienteId: number | null
  }

  export type UsuarioClienteMinAggregateOutputType = {
    usuarioId: number | null
    clienteId: number | null
  }

  export type UsuarioClienteMaxAggregateOutputType = {
    usuarioId: number | null
    clienteId: number | null
  }

  export type UsuarioClienteCountAggregateOutputType = {
    usuarioId: number
    clienteId: number
    _all: number
  }


  export type UsuarioClienteAvgAggregateInputType = {
    usuarioId?: true
    clienteId?: true
  }

  export type UsuarioClienteSumAggregateInputType = {
    usuarioId?: true
    clienteId?: true
  }

  export type UsuarioClienteMinAggregateInputType = {
    usuarioId?: true
    clienteId?: true
  }

  export type UsuarioClienteMaxAggregateInputType = {
    usuarioId?: true
    clienteId?: true
  }

  export type UsuarioClienteCountAggregateInputType = {
    usuarioId?: true
    clienteId?: true
    _all?: true
  }

  export type UsuarioClienteAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which UsuarioCliente to aggregate.
     */
    where?: UsuarioClienteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UsuarioClientes to fetch.
     */
    orderBy?: UsuarioClienteOrderByWithRelationInput | UsuarioClienteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UsuarioClienteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UsuarioClientes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UsuarioClientes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned UsuarioClientes
    **/
    _count?: true | UsuarioClienteCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UsuarioClienteAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UsuarioClienteSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UsuarioClienteMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UsuarioClienteMaxAggregateInputType
  }

  export type GetUsuarioClienteAggregateType<T extends UsuarioClienteAggregateArgs> = {
        [P in keyof T & keyof AggregateUsuarioCliente]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUsuarioCliente[P]>
      : GetScalarType<T[P], AggregateUsuarioCliente[P]>
  }




  export type UsuarioClienteGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UsuarioClienteWhereInput
    orderBy?: UsuarioClienteOrderByWithAggregationInput | UsuarioClienteOrderByWithAggregationInput[]
    by: UsuarioClienteScalarFieldEnum[] | UsuarioClienteScalarFieldEnum
    having?: UsuarioClienteScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UsuarioClienteCountAggregateInputType | true
    _avg?: UsuarioClienteAvgAggregateInputType
    _sum?: UsuarioClienteSumAggregateInputType
    _min?: UsuarioClienteMinAggregateInputType
    _max?: UsuarioClienteMaxAggregateInputType
  }

  export type UsuarioClienteGroupByOutputType = {
    usuarioId: number
    clienteId: number
    _count: UsuarioClienteCountAggregateOutputType | null
    _avg: UsuarioClienteAvgAggregateOutputType | null
    _sum: UsuarioClienteSumAggregateOutputType | null
    _min: UsuarioClienteMinAggregateOutputType | null
    _max: UsuarioClienteMaxAggregateOutputType | null
  }

  type GetUsuarioClienteGroupByPayload<T extends UsuarioClienteGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UsuarioClienteGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UsuarioClienteGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UsuarioClienteGroupByOutputType[P]>
            : GetScalarType<T[P], UsuarioClienteGroupByOutputType[P]>
        }
      >
    >


  export type UsuarioClienteSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    usuarioId?: boolean
    clienteId?: boolean
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
    cliente?: boolean | ClienteDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["usuarioCliente"]>

  export type UsuarioClienteSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    usuarioId?: boolean
    clienteId?: boolean
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
    cliente?: boolean | ClienteDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["usuarioCliente"]>

  export type UsuarioClienteSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    usuarioId?: boolean
    clienteId?: boolean
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
    cliente?: boolean | ClienteDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["usuarioCliente"]>

  export type UsuarioClienteSelectScalar = {
    usuarioId?: boolean
    clienteId?: boolean
  }

  export type UsuarioClienteOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"usuarioId" | "clienteId", ExtArgs["result"]["usuarioCliente"]>
  export type UsuarioClienteInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
    cliente?: boolean | ClienteDefaultArgs<ExtArgs>
  }
  export type UsuarioClienteIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
    cliente?: boolean | ClienteDefaultArgs<ExtArgs>
  }
  export type UsuarioClienteIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
    cliente?: boolean | ClienteDefaultArgs<ExtArgs>
  }

  export type $UsuarioClientePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "UsuarioCliente"
    objects: {
      usuario: Prisma.$UsuarioPayload<ExtArgs>
      cliente: Prisma.$ClientePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      usuarioId: number
      clienteId: number
    }, ExtArgs["result"]["usuarioCliente"]>
    composites: {}
  }

  type UsuarioClienteGetPayload<S extends boolean | null | undefined | UsuarioClienteDefaultArgs> = $Result.GetResult<Prisma.$UsuarioClientePayload, S>

  type UsuarioClienteCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UsuarioClienteFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UsuarioClienteCountAggregateInputType | true
    }

  export interface UsuarioClienteDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['UsuarioCliente'], meta: { name: 'UsuarioCliente' } }
    /**
     * Find zero or one UsuarioCliente that matches the filter.
     * @param {UsuarioClienteFindUniqueArgs} args - Arguments to find a UsuarioCliente
     * @example
     * // Get one UsuarioCliente
     * const usuarioCliente = await prisma.usuarioCliente.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UsuarioClienteFindUniqueArgs>(args: SelectSubset<T, UsuarioClienteFindUniqueArgs<ExtArgs>>): Prisma__UsuarioClienteClient<$Result.GetResult<Prisma.$UsuarioClientePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one UsuarioCliente that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UsuarioClienteFindUniqueOrThrowArgs} args - Arguments to find a UsuarioCliente
     * @example
     * // Get one UsuarioCliente
     * const usuarioCliente = await prisma.usuarioCliente.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UsuarioClienteFindUniqueOrThrowArgs>(args: SelectSubset<T, UsuarioClienteFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UsuarioClienteClient<$Result.GetResult<Prisma.$UsuarioClientePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first UsuarioCliente that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioClienteFindFirstArgs} args - Arguments to find a UsuarioCliente
     * @example
     * // Get one UsuarioCliente
     * const usuarioCliente = await prisma.usuarioCliente.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UsuarioClienteFindFirstArgs>(args?: SelectSubset<T, UsuarioClienteFindFirstArgs<ExtArgs>>): Prisma__UsuarioClienteClient<$Result.GetResult<Prisma.$UsuarioClientePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first UsuarioCliente that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioClienteFindFirstOrThrowArgs} args - Arguments to find a UsuarioCliente
     * @example
     * // Get one UsuarioCliente
     * const usuarioCliente = await prisma.usuarioCliente.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UsuarioClienteFindFirstOrThrowArgs>(args?: SelectSubset<T, UsuarioClienteFindFirstOrThrowArgs<ExtArgs>>): Prisma__UsuarioClienteClient<$Result.GetResult<Prisma.$UsuarioClientePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more UsuarioClientes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioClienteFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all UsuarioClientes
     * const usuarioClientes = await prisma.usuarioCliente.findMany()
     * 
     * // Get first 10 UsuarioClientes
     * const usuarioClientes = await prisma.usuarioCliente.findMany({ take: 10 })
     * 
     * // Only select the `usuarioId`
     * const usuarioClienteWithUsuarioIdOnly = await prisma.usuarioCliente.findMany({ select: { usuarioId: true } })
     * 
     */
    findMany<T extends UsuarioClienteFindManyArgs>(args?: SelectSubset<T, UsuarioClienteFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsuarioClientePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a UsuarioCliente.
     * @param {UsuarioClienteCreateArgs} args - Arguments to create a UsuarioCliente.
     * @example
     * // Create one UsuarioCliente
     * const UsuarioCliente = await prisma.usuarioCliente.create({
     *   data: {
     *     // ... data to create a UsuarioCliente
     *   }
     * })
     * 
     */
    create<T extends UsuarioClienteCreateArgs>(args: SelectSubset<T, UsuarioClienteCreateArgs<ExtArgs>>): Prisma__UsuarioClienteClient<$Result.GetResult<Prisma.$UsuarioClientePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many UsuarioClientes.
     * @param {UsuarioClienteCreateManyArgs} args - Arguments to create many UsuarioClientes.
     * @example
     * // Create many UsuarioClientes
     * const usuarioCliente = await prisma.usuarioCliente.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UsuarioClienteCreateManyArgs>(args?: SelectSubset<T, UsuarioClienteCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many UsuarioClientes and returns the data saved in the database.
     * @param {UsuarioClienteCreateManyAndReturnArgs} args - Arguments to create many UsuarioClientes.
     * @example
     * // Create many UsuarioClientes
     * const usuarioCliente = await prisma.usuarioCliente.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many UsuarioClientes and only return the `usuarioId`
     * const usuarioClienteWithUsuarioIdOnly = await prisma.usuarioCliente.createManyAndReturn({
     *   select: { usuarioId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UsuarioClienteCreateManyAndReturnArgs>(args?: SelectSubset<T, UsuarioClienteCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsuarioClientePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a UsuarioCliente.
     * @param {UsuarioClienteDeleteArgs} args - Arguments to delete one UsuarioCliente.
     * @example
     * // Delete one UsuarioCliente
     * const UsuarioCliente = await prisma.usuarioCliente.delete({
     *   where: {
     *     // ... filter to delete one UsuarioCliente
     *   }
     * })
     * 
     */
    delete<T extends UsuarioClienteDeleteArgs>(args: SelectSubset<T, UsuarioClienteDeleteArgs<ExtArgs>>): Prisma__UsuarioClienteClient<$Result.GetResult<Prisma.$UsuarioClientePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one UsuarioCliente.
     * @param {UsuarioClienteUpdateArgs} args - Arguments to update one UsuarioCliente.
     * @example
     * // Update one UsuarioCliente
     * const usuarioCliente = await prisma.usuarioCliente.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UsuarioClienteUpdateArgs>(args: SelectSubset<T, UsuarioClienteUpdateArgs<ExtArgs>>): Prisma__UsuarioClienteClient<$Result.GetResult<Prisma.$UsuarioClientePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more UsuarioClientes.
     * @param {UsuarioClienteDeleteManyArgs} args - Arguments to filter UsuarioClientes to delete.
     * @example
     * // Delete a few UsuarioClientes
     * const { count } = await prisma.usuarioCliente.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UsuarioClienteDeleteManyArgs>(args?: SelectSubset<T, UsuarioClienteDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more UsuarioClientes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioClienteUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many UsuarioClientes
     * const usuarioCliente = await prisma.usuarioCliente.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UsuarioClienteUpdateManyArgs>(args: SelectSubset<T, UsuarioClienteUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more UsuarioClientes and returns the data updated in the database.
     * @param {UsuarioClienteUpdateManyAndReturnArgs} args - Arguments to update many UsuarioClientes.
     * @example
     * // Update many UsuarioClientes
     * const usuarioCliente = await prisma.usuarioCliente.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more UsuarioClientes and only return the `usuarioId`
     * const usuarioClienteWithUsuarioIdOnly = await prisma.usuarioCliente.updateManyAndReturn({
     *   select: { usuarioId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UsuarioClienteUpdateManyAndReturnArgs>(args: SelectSubset<T, UsuarioClienteUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsuarioClientePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one UsuarioCliente.
     * @param {UsuarioClienteUpsertArgs} args - Arguments to update or create a UsuarioCliente.
     * @example
     * // Update or create a UsuarioCliente
     * const usuarioCliente = await prisma.usuarioCliente.upsert({
     *   create: {
     *     // ... data to create a UsuarioCliente
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the UsuarioCliente we want to update
     *   }
     * })
     */
    upsert<T extends UsuarioClienteUpsertArgs>(args: SelectSubset<T, UsuarioClienteUpsertArgs<ExtArgs>>): Prisma__UsuarioClienteClient<$Result.GetResult<Prisma.$UsuarioClientePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of UsuarioClientes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioClienteCountArgs} args - Arguments to filter UsuarioClientes to count.
     * @example
     * // Count the number of UsuarioClientes
     * const count = await prisma.usuarioCliente.count({
     *   where: {
     *     // ... the filter for the UsuarioClientes we want to count
     *   }
     * })
    **/
    count<T extends UsuarioClienteCountArgs>(
      args?: Subset<T, UsuarioClienteCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UsuarioClienteCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a UsuarioCliente.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioClienteAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UsuarioClienteAggregateArgs>(args: Subset<T, UsuarioClienteAggregateArgs>): Prisma.PrismaPromise<GetUsuarioClienteAggregateType<T>>

    /**
     * Group by UsuarioCliente.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioClienteGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UsuarioClienteGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UsuarioClienteGroupByArgs['orderBy'] }
        : { orderBy?: UsuarioClienteGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UsuarioClienteGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUsuarioClienteGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the UsuarioCliente model
   */
  readonly fields: UsuarioClienteFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for UsuarioCliente.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UsuarioClienteClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    usuario<T extends UsuarioDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UsuarioDefaultArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    cliente<T extends ClienteDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ClienteDefaultArgs<ExtArgs>>): Prisma__ClienteClient<$Result.GetResult<Prisma.$ClientePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the UsuarioCliente model
   */
  interface UsuarioClienteFieldRefs {
    readonly usuarioId: FieldRef<"UsuarioCliente", 'Int'>
    readonly clienteId: FieldRef<"UsuarioCliente", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * UsuarioCliente findUnique
   */
  export type UsuarioClienteFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsuarioCliente
     */
    select?: UsuarioClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UsuarioCliente
     */
    omit?: UsuarioClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioClienteInclude<ExtArgs> | null
    /**
     * Filter, which UsuarioCliente to fetch.
     */
    where: UsuarioClienteWhereUniqueInput
  }

  /**
   * UsuarioCliente findUniqueOrThrow
   */
  export type UsuarioClienteFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsuarioCliente
     */
    select?: UsuarioClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UsuarioCliente
     */
    omit?: UsuarioClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioClienteInclude<ExtArgs> | null
    /**
     * Filter, which UsuarioCliente to fetch.
     */
    where: UsuarioClienteWhereUniqueInput
  }

  /**
   * UsuarioCliente findFirst
   */
  export type UsuarioClienteFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsuarioCliente
     */
    select?: UsuarioClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UsuarioCliente
     */
    omit?: UsuarioClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioClienteInclude<ExtArgs> | null
    /**
     * Filter, which UsuarioCliente to fetch.
     */
    where?: UsuarioClienteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UsuarioClientes to fetch.
     */
    orderBy?: UsuarioClienteOrderByWithRelationInput | UsuarioClienteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for UsuarioClientes.
     */
    cursor?: UsuarioClienteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UsuarioClientes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UsuarioClientes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UsuarioClientes.
     */
    distinct?: UsuarioClienteScalarFieldEnum | UsuarioClienteScalarFieldEnum[]
  }

  /**
   * UsuarioCliente findFirstOrThrow
   */
  export type UsuarioClienteFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsuarioCliente
     */
    select?: UsuarioClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UsuarioCliente
     */
    omit?: UsuarioClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioClienteInclude<ExtArgs> | null
    /**
     * Filter, which UsuarioCliente to fetch.
     */
    where?: UsuarioClienteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UsuarioClientes to fetch.
     */
    orderBy?: UsuarioClienteOrderByWithRelationInput | UsuarioClienteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for UsuarioClientes.
     */
    cursor?: UsuarioClienteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UsuarioClientes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UsuarioClientes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UsuarioClientes.
     */
    distinct?: UsuarioClienteScalarFieldEnum | UsuarioClienteScalarFieldEnum[]
  }

  /**
   * UsuarioCliente findMany
   */
  export type UsuarioClienteFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsuarioCliente
     */
    select?: UsuarioClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UsuarioCliente
     */
    omit?: UsuarioClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioClienteInclude<ExtArgs> | null
    /**
     * Filter, which UsuarioClientes to fetch.
     */
    where?: UsuarioClienteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UsuarioClientes to fetch.
     */
    orderBy?: UsuarioClienteOrderByWithRelationInput | UsuarioClienteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing UsuarioClientes.
     */
    cursor?: UsuarioClienteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UsuarioClientes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UsuarioClientes.
     */
    skip?: number
    distinct?: UsuarioClienteScalarFieldEnum | UsuarioClienteScalarFieldEnum[]
  }

  /**
   * UsuarioCliente create
   */
  export type UsuarioClienteCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsuarioCliente
     */
    select?: UsuarioClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UsuarioCliente
     */
    omit?: UsuarioClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioClienteInclude<ExtArgs> | null
    /**
     * The data needed to create a UsuarioCliente.
     */
    data: XOR<UsuarioClienteCreateInput, UsuarioClienteUncheckedCreateInput>
  }

  /**
   * UsuarioCliente createMany
   */
  export type UsuarioClienteCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many UsuarioClientes.
     */
    data: UsuarioClienteCreateManyInput | UsuarioClienteCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * UsuarioCliente createManyAndReturn
   */
  export type UsuarioClienteCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsuarioCliente
     */
    select?: UsuarioClienteSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the UsuarioCliente
     */
    omit?: UsuarioClienteOmit<ExtArgs> | null
    /**
     * The data used to create many UsuarioClientes.
     */
    data: UsuarioClienteCreateManyInput | UsuarioClienteCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioClienteIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * UsuarioCliente update
   */
  export type UsuarioClienteUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsuarioCliente
     */
    select?: UsuarioClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UsuarioCliente
     */
    omit?: UsuarioClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioClienteInclude<ExtArgs> | null
    /**
     * The data needed to update a UsuarioCliente.
     */
    data: XOR<UsuarioClienteUpdateInput, UsuarioClienteUncheckedUpdateInput>
    /**
     * Choose, which UsuarioCliente to update.
     */
    where: UsuarioClienteWhereUniqueInput
  }

  /**
   * UsuarioCliente updateMany
   */
  export type UsuarioClienteUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update UsuarioClientes.
     */
    data: XOR<UsuarioClienteUpdateManyMutationInput, UsuarioClienteUncheckedUpdateManyInput>
    /**
     * Filter which UsuarioClientes to update
     */
    where?: UsuarioClienteWhereInput
    /**
     * Limit how many UsuarioClientes to update.
     */
    limit?: number
  }

  /**
   * UsuarioCliente updateManyAndReturn
   */
  export type UsuarioClienteUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsuarioCliente
     */
    select?: UsuarioClienteSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the UsuarioCliente
     */
    omit?: UsuarioClienteOmit<ExtArgs> | null
    /**
     * The data used to update UsuarioClientes.
     */
    data: XOR<UsuarioClienteUpdateManyMutationInput, UsuarioClienteUncheckedUpdateManyInput>
    /**
     * Filter which UsuarioClientes to update
     */
    where?: UsuarioClienteWhereInput
    /**
     * Limit how many UsuarioClientes to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioClienteIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * UsuarioCliente upsert
   */
  export type UsuarioClienteUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsuarioCliente
     */
    select?: UsuarioClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UsuarioCliente
     */
    omit?: UsuarioClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioClienteInclude<ExtArgs> | null
    /**
     * The filter to search for the UsuarioCliente to update in case it exists.
     */
    where: UsuarioClienteWhereUniqueInput
    /**
     * In case the UsuarioCliente found by the `where` argument doesn't exist, create a new UsuarioCliente with this data.
     */
    create: XOR<UsuarioClienteCreateInput, UsuarioClienteUncheckedCreateInput>
    /**
     * In case the UsuarioCliente was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UsuarioClienteUpdateInput, UsuarioClienteUncheckedUpdateInput>
  }

  /**
   * UsuarioCliente delete
   */
  export type UsuarioClienteDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsuarioCliente
     */
    select?: UsuarioClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UsuarioCliente
     */
    omit?: UsuarioClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioClienteInclude<ExtArgs> | null
    /**
     * Filter which UsuarioCliente to delete.
     */
    where: UsuarioClienteWhereUniqueInput
  }

  /**
   * UsuarioCliente deleteMany
   */
  export type UsuarioClienteDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which UsuarioClientes to delete
     */
    where?: UsuarioClienteWhereInput
    /**
     * Limit how many UsuarioClientes to delete.
     */
    limit?: number
  }

  /**
   * UsuarioCliente without action
   */
  export type UsuarioClienteDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsuarioCliente
     */
    select?: UsuarioClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UsuarioCliente
     */
    omit?: UsuarioClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioClienteInclude<ExtArgs> | null
  }


  /**
   * Model TipoRequisito
   */

  export type AggregateTipoRequisito = {
    _count: TipoRequisitoCountAggregateOutputType | null
    _avg: TipoRequisitoAvgAggregateOutputType | null
    _sum: TipoRequisitoSumAggregateOutputType | null
    _min: TipoRequisitoMinAggregateOutputType | null
    _max: TipoRequisitoMaxAggregateOutputType | null
  }

  export type TipoRequisitoAvgAggregateOutputType = {
    id: number | null
  }

  export type TipoRequisitoSumAggregateOutputType = {
    id: number | null
  }

  export type TipoRequisitoMinAggregateOutputType = {
    id: number | null
    nombre: string | null
    descripcion: string | null
  }

  export type TipoRequisitoMaxAggregateOutputType = {
    id: number | null
    nombre: string | null
    descripcion: string | null
  }

  export type TipoRequisitoCountAggregateOutputType = {
    id: number
    nombre: number
    descripcion: number
    _all: number
  }


  export type TipoRequisitoAvgAggregateInputType = {
    id?: true
  }

  export type TipoRequisitoSumAggregateInputType = {
    id?: true
  }

  export type TipoRequisitoMinAggregateInputType = {
    id?: true
    nombre?: true
    descripcion?: true
  }

  export type TipoRequisitoMaxAggregateInputType = {
    id?: true
    nombre?: true
    descripcion?: true
  }

  export type TipoRequisitoCountAggregateInputType = {
    id?: true
    nombre?: true
    descripcion?: true
    _all?: true
  }

  export type TipoRequisitoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TipoRequisito to aggregate.
     */
    where?: TipoRequisitoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TipoRequisitos to fetch.
     */
    orderBy?: TipoRequisitoOrderByWithRelationInput | TipoRequisitoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TipoRequisitoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TipoRequisitos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TipoRequisitos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TipoRequisitos
    **/
    _count?: true | TipoRequisitoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TipoRequisitoAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TipoRequisitoSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TipoRequisitoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TipoRequisitoMaxAggregateInputType
  }

  export type GetTipoRequisitoAggregateType<T extends TipoRequisitoAggregateArgs> = {
        [P in keyof T & keyof AggregateTipoRequisito]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTipoRequisito[P]>
      : GetScalarType<T[P], AggregateTipoRequisito[P]>
  }




  export type TipoRequisitoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TipoRequisitoWhereInput
    orderBy?: TipoRequisitoOrderByWithAggregationInput | TipoRequisitoOrderByWithAggregationInput[]
    by: TipoRequisitoScalarFieldEnum[] | TipoRequisitoScalarFieldEnum
    having?: TipoRequisitoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TipoRequisitoCountAggregateInputType | true
    _avg?: TipoRequisitoAvgAggregateInputType
    _sum?: TipoRequisitoSumAggregateInputType
    _min?: TipoRequisitoMinAggregateInputType
    _max?: TipoRequisitoMaxAggregateInputType
  }

  export type TipoRequisitoGroupByOutputType = {
    id: number
    nombre: string
    descripcion: string | null
    _count: TipoRequisitoCountAggregateOutputType | null
    _avg: TipoRequisitoAvgAggregateOutputType | null
    _sum: TipoRequisitoSumAggregateOutputType | null
    _min: TipoRequisitoMinAggregateOutputType | null
    _max: TipoRequisitoMaxAggregateOutputType | null
  }

  type GetTipoRequisitoGroupByPayload<T extends TipoRequisitoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TipoRequisitoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TipoRequisitoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TipoRequisitoGroupByOutputType[P]>
            : GetScalarType<T[P], TipoRequisitoGroupByOutputType[P]>
        }
      >
    >


  export type TipoRequisitoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    descripcion?: boolean
    normas?: boolean | TipoRequisito$normasArgs<ExtArgs>
    _count?: boolean | TipoRequisitoCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["tipoRequisito"]>

  export type TipoRequisitoSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    descripcion?: boolean
  }, ExtArgs["result"]["tipoRequisito"]>

  export type TipoRequisitoSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    descripcion?: boolean
  }, ExtArgs["result"]["tipoRequisito"]>

  export type TipoRequisitoSelectScalar = {
    id?: boolean
    nombre?: boolean
    descripcion?: boolean
  }

  export type TipoRequisitoOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nombre" | "descripcion", ExtArgs["result"]["tipoRequisito"]>
  export type TipoRequisitoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    normas?: boolean | TipoRequisito$normasArgs<ExtArgs>
    _count?: boolean | TipoRequisitoCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TipoRequisitoIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type TipoRequisitoIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $TipoRequisitoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TipoRequisito"
    objects: {
      normas: Prisma.$NormaPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      nombre: string
      descripcion: string | null
    }, ExtArgs["result"]["tipoRequisito"]>
    composites: {}
  }

  type TipoRequisitoGetPayload<S extends boolean | null | undefined | TipoRequisitoDefaultArgs> = $Result.GetResult<Prisma.$TipoRequisitoPayload, S>

  type TipoRequisitoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TipoRequisitoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TipoRequisitoCountAggregateInputType | true
    }

  export interface TipoRequisitoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TipoRequisito'], meta: { name: 'TipoRequisito' } }
    /**
     * Find zero or one TipoRequisito that matches the filter.
     * @param {TipoRequisitoFindUniqueArgs} args - Arguments to find a TipoRequisito
     * @example
     * // Get one TipoRequisito
     * const tipoRequisito = await prisma.tipoRequisito.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TipoRequisitoFindUniqueArgs>(args: SelectSubset<T, TipoRequisitoFindUniqueArgs<ExtArgs>>): Prisma__TipoRequisitoClient<$Result.GetResult<Prisma.$TipoRequisitoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one TipoRequisito that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TipoRequisitoFindUniqueOrThrowArgs} args - Arguments to find a TipoRequisito
     * @example
     * // Get one TipoRequisito
     * const tipoRequisito = await prisma.tipoRequisito.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TipoRequisitoFindUniqueOrThrowArgs>(args: SelectSubset<T, TipoRequisitoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TipoRequisitoClient<$Result.GetResult<Prisma.$TipoRequisitoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TipoRequisito that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TipoRequisitoFindFirstArgs} args - Arguments to find a TipoRequisito
     * @example
     * // Get one TipoRequisito
     * const tipoRequisito = await prisma.tipoRequisito.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TipoRequisitoFindFirstArgs>(args?: SelectSubset<T, TipoRequisitoFindFirstArgs<ExtArgs>>): Prisma__TipoRequisitoClient<$Result.GetResult<Prisma.$TipoRequisitoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TipoRequisito that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TipoRequisitoFindFirstOrThrowArgs} args - Arguments to find a TipoRequisito
     * @example
     * // Get one TipoRequisito
     * const tipoRequisito = await prisma.tipoRequisito.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TipoRequisitoFindFirstOrThrowArgs>(args?: SelectSubset<T, TipoRequisitoFindFirstOrThrowArgs<ExtArgs>>): Prisma__TipoRequisitoClient<$Result.GetResult<Prisma.$TipoRequisitoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more TipoRequisitos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TipoRequisitoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TipoRequisitos
     * const tipoRequisitos = await prisma.tipoRequisito.findMany()
     * 
     * // Get first 10 TipoRequisitos
     * const tipoRequisitos = await prisma.tipoRequisito.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const tipoRequisitoWithIdOnly = await prisma.tipoRequisito.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TipoRequisitoFindManyArgs>(args?: SelectSubset<T, TipoRequisitoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TipoRequisitoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a TipoRequisito.
     * @param {TipoRequisitoCreateArgs} args - Arguments to create a TipoRequisito.
     * @example
     * // Create one TipoRequisito
     * const TipoRequisito = await prisma.tipoRequisito.create({
     *   data: {
     *     // ... data to create a TipoRequisito
     *   }
     * })
     * 
     */
    create<T extends TipoRequisitoCreateArgs>(args: SelectSubset<T, TipoRequisitoCreateArgs<ExtArgs>>): Prisma__TipoRequisitoClient<$Result.GetResult<Prisma.$TipoRequisitoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many TipoRequisitos.
     * @param {TipoRequisitoCreateManyArgs} args - Arguments to create many TipoRequisitos.
     * @example
     * // Create many TipoRequisitos
     * const tipoRequisito = await prisma.tipoRequisito.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TipoRequisitoCreateManyArgs>(args?: SelectSubset<T, TipoRequisitoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TipoRequisitos and returns the data saved in the database.
     * @param {TipoRequisitoCreateManyAndReturnArgs} args - Arguments to create many TipoRequisitos.
     * @example
     * // Create many TipoRequisitos
     * const tipoRequisito = await prisma.tipoRequisito.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TipoRequisitos and only return the `id`
     * const tipoRequisitoWithIdOnly = await prisma.tipoRequisito.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TipoRequisitoCreateManyAndReturnArgs>(args?: SelectSubset<T, TipoRequisitoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TipoRequisitoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a TipoRequisito.
     * @param {TipoRequisitoDeleteArgs} args - Arguments to delete one TipoRequisito.
     * @example
     * // Delete one TipoRequisito
     * const TipoRequisito = await prisma.tipoRequisito.delete({
     *   where: {
     *     // ... filter to delete one TipoRequisito
     *   }
     * })
     * 
     */
    delete<T extends TipoRequisitoDeleteArgs>(args: SelectSubset<T, TipoRequisitoDeleteArgs<ExtArgs>>): Prisma__TipoRequisitoClient<$Result.GetResult<Prisma.$TipoRequisitoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one TipoRequisito.
     * @param {TipoRequisitoUpdateArgs} args - Arguments to update one TipoRequisito.
     * @example
     * // Update one TipoRequisito
     * const tipoRequisito = await prisma.tipoRequisito.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TipoRequisitoUpdateArgs>(args: SelectSubset<T, TipoRequisitoUpdateArgs<ExtArgs>>): Prisma__TipoRequisitoClient<$Result.GetResult<Prisma.$TipoRequisitoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more TipoRequisitos.
     * @param {TipoRequisitoDeleteManyArgs} args - Arguments to filter TipoRequisitos to delete.
     * @example
     * // Delete a few TipoRequisitos
     * const { count } = await prisma.tipoRequisito.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TipoRequisitoDeleteManyArgs>(args?: SelectSubset<T, TipoRequisitoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TipoRequisitos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TipoRequisitoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TipoRequisitos
     * const tipoRequisito = await prisma.tipoRequisito.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TipoRequisitoUpdateManyArgs>(args: SelectSubset<T, TipoRequisitoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TipoRequisitos and returns the data updated in the database.
     * @param {TipoRequisitoUpdateManyAndReturnArgs} args - Arguments to update many TipoRequisitos.
     * @example
     * // Update many TipoRequisitos
     * const tipoRequisito = await prisma.tipoRequisito.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more TipoRequisitos and only return the `id`
     * const tipoRequisitoWithIdOnly = await prisma.tipoRequisito.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TipoRequisitoUpdateManyAndReturnArgs>(args: SelectSubset<T, TipoRequisitoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TipoRequisitoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one TipoRequisito.
     * @param {TipoRequisitoUpsertArgs} args - Arguments to update or create a TipoRequisito.
     * @example
     * // Update or create a TipoRequisito
     * const tipoRequisito = await prisma.tipoRequisito.upsert({
     *   create: {
     *     // ... data to create a TipoRequisito
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TipoRequisito we want to update
     *   }
     * })
     */
    upsert<T extends TipoRequisitoUpsertArgs>(args: SelectSubset<T, TipoRequisitoUpsertArgs<ExtArgs>>): Prisma__TipoRequisitoClient<$Result.GetResult<Prisma.$TipoRequisitoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of TipoRequisitos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TipoRequisitoCountArgs} args - Arguments to filter TipoRequisitos to count.
     * @example
     * // Count the number of TipoRequisitos
     * const count = await prisma.tipoRequisito.count({
     *   where: {
     *     // ... the filter for the TipoRequisitos we want to count
     *   }
     * })
    **/
    count<T extends TipoRequisitoCountArgs>(
      args?: Subset<T, TipoRequisitoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TipoRequisitoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TipoRequisito.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TipoRequisitoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TipoRequisitoAggregateArgs>(args: Subset<T, TipoRequisitoAggregateArgs>): Prisma.PrismaPromise<GetTipoRequisitoAggregateType<T>>

    /**
     * Group by TipoRequisito.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TipoRequisitoGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TipoRequisitoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TipoRequisitoGroupByArgs['orderBy'] }
        : { orderBy?: TipoRequisitoGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TipoRequisitoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTipoRequisitoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TipoRequisito model
   */
  readonly fields: TipoRequisitoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TipoRequisito.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TipoRequisitoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    normas<T extends TipoRequisito$normasArgs<ExtArgs> = {}>(args?: Subset<T, TipoRequisito$normasArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NormaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the TipoRequisito model
   */
  interface TipoRequisitoFieldRefs {
    readonly id: FieldRef<"TipoRequisito", 'Int'>
    readonly nombre: FieldRef<"TipoRequisito", 'String'>
    readonly descripcion: FieldRef<"TipoRequisito", 'String'>
  }
    

  // Custom InputTypes
  /**
   * TipoRequisito findUnique
   */
  export type TipoRequisitoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoRequisito
     */
    select?: TipoRequisitoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TipoRequisito
     */
    omit?: TipoRequisitoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TipoRequisitoInclude<ExtArgs> | null
    /**
     * Filter, which TipoRequisito to fetch.
     */
    where: TipoRequisitoWhereUniqueInput
  }

  /**
   * TipoRequisito findUniqueOrThrow
   */
  export type TipoRequisitoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoRequisito
     */
    select?: TipoRequisitoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TipoRequisito
     */
    omit?: TipoRequisitoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TipoRequisitoInclude<ExtArgs> | null
    /**
     * Filter, which TipoRequisito to fetch.
     */
    where: TipoRequisitoWhereUniqueInput
  }

  /**
   * TipoRequisito findFirst
   */
  export type TipoRequisitoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoRequisito
     */
    select?: TipoRequisitoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TipoRequisito
     */
    omit?: TipoRequisitoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TipoRequisitoInclude<ExtArgs> | null
    /**
     * Filter, which TipoRequisito to fetch.
     */
    where?: TipoRequisitoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TipoRequisitos to fetch.
     */
    orderBy?: TipoRequisitoOrderByWithRelationInput | TipoRequisitoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TipoRequisitos.
     */
    cursor?: TipoRequisitoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TipoRequisitos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TipoRequisitos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TipoRequisitos.
     */
    distinct?: TipoRequisitoScalarFieldEnum | TipoRequisitoScalarFieldEnum[]
  }

  /**
   * TipoRequisito findFirstOrThrow
   */
  export type TipoRequisitoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoRequisito
     */
    select?: TipoRequisitoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TipoRequisito
     */
    omit?: TipoRequisitoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TipoRequisitoInclude<ExtArgs> | null
    /**
     * Filter, which TipoRequisito to fetch.
     */
    where?: TipoRequisitoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TipoRequisitos to fetch.
     */
    orderBy?: TipoRequisitoOrderByWithRelationInput | TipoRequisitoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TipoRequisitos.
     */
    cursor?: TipoRequisitoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TipoRequisitos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TipoRequisitos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TipoRequisitos.
     */
    distinct?: TipoRequisitoScalarFieldEnum | TipoRequisitoScalarFieldEnum[]
  }

  /**
   * TipoRequisito findMany
   */
  export type TipoRequisitoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoRequisito
     */
    select?: TipoRequisitoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TipoRequisito
     */
    omit?: TipoRequisitoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TipoRequisitoInclude<ExtArgs> | null
    /**
     * Filter, which TipoRequisitos to fetch.
     */
    where?: TipoRequisitoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TipoRequisitos to fetch.
     */
    orderBy?: TipoRequisitoOrderByWithRelationInput | TipoRequisitoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TipoRequisitos.
     */
    cursor?: TipoRequisitoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TipoRequisitos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TipoRequisitos.
     */
    skip?: number
    distinct?: TipoRequisitoScalarFieldEnum | TipoRequisitoScalarFieldEnum[]
  }

  /**
   * TipoRequisito create
   */
  export type TipoRequisitoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoRequisito
     */
    select?: TipoRequisitoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TipoRequisito
     */
    omit?: TipoRequisitoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TipoRequisitoInclude<ExtArgs> | null
    /**
     * The data needed to create a TipoRequisito.
     */
    data: XOR<TipoRequisitoCreateInput, TipoRequisitoUncheckedCreateInput>
  }

  /**
   * TipoRequisito createMany
   */
  export type TipoRequisitoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TipoRequisitos.
     */
    data: TipoRequisitoCreateManyInput | TipoRequisitoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TipoRequisito createManyAndReturn
   */
  export type TipoRequisitoCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoRequisito
     */
    select?: TipoRequisitoSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TipoRequisito
     */
    omit?: TipoRequisitoOmit<ExtArgs> | null
    /**
     * The data used to create many TipoRequisitos.
     */
    data: TipoRequisitoCreateManyInput | TipoRequisitoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TipoRequisito update
   */
  export type TipoRequisitoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoRequisito
     */
    select?: TipoRequisitoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TipoRequisito
     */
    omit?: TipoRequisitoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TipoRequisitoInclude<ExtArgs> | null
    /**
     * The data needed to update a TipoRequisito.
     */
    data: XOR<TipoRequisitoUpdateInput, TipoRequisitoUncheckedUpdateInput>
    /**
     * Choose, which TipoRequisito to update.
     */
    where: TipoRequisitoWhereUniqueInput
  }

  /**
   * TipoRequisito updateMany
   */
  export type TipoRequisitoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TipoRequisitos.
     */
    data: XOR<TipoRequisitoUpdateManyMutationInput, TipoRequisitoUncheckedUpdateManyInput>
    /**
     * Filter which TipoRequisitos to update
     */
    where?: TipoRequisitoWhereInput
    /**
     * Limit how many TipoRequisitos to update.
     */
    limit?: number
  }

  /**
   * TipoRequisito updateManyAndReturn
   */
  export type TipoRequisitoUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoRequisito
     */
    select?: TipoRequisitoSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TipoRequisito
     */
    omit?: TipoRequisitoOmit<ExtArgs> | null
    /**
     * The data used to update TipoRequisitos.
     */
    data: XOR<TipoRequisitoUpdateManyMutationInput, TipoRequisitoUncheckedUpdateManyInput>
    /**
     * Filter which TipoRequisitos to update
     */
    where?: TipoRequisitoWhereInput
    /**
     * Limit how many TipoRequisitos to update.
     */
    limit?: number
  }

  /**
   * TipoRequisito upsert
   */
  export type TipoRequisitoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoRequisito
     */
    select?: TipoRequisitoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TipoRequisito
     */
    omit?: TipoRequisitoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TipoRequisitoInclude<ExtArgs> | null
    /**
     * The filter to search for the TipoRequisito to update in case it exists.
     */
    where: TipoRequisitoWhereUniqueInput
    /**
     * In case the TipoRequisito found by the `where` argument doesn't exist, create a new TipoRequisito with this data.
     */
    create: XOR<TipoRequisitoCreateInput, TipoRequisitoUncheckedCreateInput>
    /**
     * In case the TipoRequisito was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TipoRequisitoUpdateInput, TipoRequisitoUncheckedUpdateInput>
  }

  /**
   * TipoRequisito delete
   */
  export type TipoRequisitoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoRequisito
     */
    select?: TipoRequisitoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TipoRequisito
     */
    omit?: TipoRequisitoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TipoRequisitoInclude<ExtArgs> | null
    /**
     * Filter which TipoRequisito to delete.
     */
    where: TipoRequisitoWhereUniqueInput
  }

  /**
   * TipoRequisito deleteMany
   */
  export type TipoRequisitoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TipoRequisitos to delete
     */
    where?: TipoRequisitoWhereInput
    /**
     * Limit how many TipoRequisitos to delete.
     */
    limit?: number
  }

  /**
   * TipoRequisito.normas
   */
  export type TipoRequisito$normasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Norma
     */
    select?: NormaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Norma
     */
    omit?: NormaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormaInclude<ExtArgs> | null
    where?: NormaWhereInput
    orderBy?: NormaOrderByWithRelationInput | NormaOrderByWithRelationInput[]
    cursor?: NormaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: NormaScalarFieldEnum | NormaScalarFieldEnum[]
  }

  /**
   * TipoRequisito without action
   */
  export type TipoRequisitoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TipoRequisito
     */
    select?: TipoRequisitoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TipoRequisito
     */
    omit?: TipoRequisitoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TipoRequisitoInclude<ExtArgs> | null
  }


  /**
   * Model Norma
   */

  export type AggregateNorma = {
    _count: NormaCountAggregateOutputType | null
    _avg: NormaAvgAggregateOutputType | null
    _sum: NormaSumAggregateOutputType | null
    _min: NormaMinAggregateOutputType | null
    _max: NormaMaxAggregateOutputType | null
  }

  export type NormaAvgAggregateOutputType = {
    id: number | null
    tipoId: number | null
  }

  export type NormaSumAggregateOutputType = {
    id: number | null
    tipoId: number | null
  }

  export type NormaMinAggregateOutputType = {
    id: number | null
    codigo: string | null
    titulo: string | null
    tipoId: number | null
    descripcion: string | null
    fechaPublicacion: Date | null
    urlOficial: string | null
  }

  export type NormaMaxAggregateOutputType = {
    id: number | null
    codigo: string | null
    titulo: string | null
    tipoId: number | null
    descripcion: string | null
    fechaPublicacion: Date | null
    urlOficial: string | null
  }

  export type NormaCountAggregateOutputType = {
    id: number
    codigo: number
    titulo: number
    tipoId: number
    descripcion: number
    fechaPublicacion: number
    urlOficial: number
    _all: number
  }


  export type NormaAvgAggregateInputType = {
    id?: true
    tipoId?: true
  }

  export type NormaSumAggregateInputType = {
    id?: true
    tipoId?: true
  }

  export type NormaMinAggregateInputType = {
    id?: true
    codigo?: true
    titulo?: true
    tipoId?: true
    descripcion?: true
    fechaPublicacion?: true
    urlOficial?: true
  }

  export type NormaMaxAggregateInputType = {
    id?: true
    codigo?: true
    titulo?: true
    tipoId?: true
    descripcion?: true
    fechaPublicacion?: true
    urlOficial?: true
  }

  export type NormaCountAggregateInputType = {
    id?: true
    codigo?: true
    titulo?: true
    tipoId?: true
    descripcion?: true
    fechaPublicacion?: true
    urlOficial?: true
    _all?: true
  }

  export type NormaAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Norma to aggregate.
     */
    where?: NormaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Normas to fetch.
     */
    orderBy?: NormaOrderByWithRelationInput | NormaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: NormaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Normas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Normas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Normas
    **/
    _count?: true | NormaCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: NormaAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: NormaSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: NormaMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: NormaMaxAggregateInputType
  }

  export type GetNormaAggregateType<T extends NormaAggregateArgs> = {
        [P in keyof T & keyof AggregateNorma]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateNorma[P]>
      : GetScalarType<T[P], AggregateNorma[P]>
  }




  export type NormaGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: NormaWhereInput
    orderBy?: NormaOrderByWithAggregationInput | NormaOrderByWithAggregationInput[]
    by: NormaScalarFieldEnum[] | NormaScalarFieldEnum
    having?: NormaScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: NormaCountAggregateInputType | true
    _avg?: NormaAvgAggregateInputType
    _sum?: NormaSumAggregateInputType
    _min?: NormaMinAggregateInputType
    _max?: NormaMaxAggregateInputType
  }

  export type NormaGroupByOutputType = {
    id: number
    codigo: string
    titulo: string
    tipoId: number
    descripcion: string | null
    fechaPublicacion: Date | null
    urlOficial: string | null
    _count: NormaCountAggregateOutputType | null
    _avg: NormaAvgAggregateOutputType | null
    _sum: NormaSumAggregateOutputType | null
    _min: NormaMinAggregateOutputType | null
    _max: NormaMaxAggregateOutputType | null
  }

  type GetNormaGroupByPayload<T extends NormaGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<NormaGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof NormaGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], NormaGroupByOutputType[P]>
            : GetScalarType<T[P], NormaGroupByOutputType[P]>
        }
      >
    >


  export type NormaSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    codigo?: boolean
    titulo?: boolean
    tipoId?: boolean
    descripcion?: boolean
    fechaPublicacion?: boolean
    urlOficial?: boolean
    tipo?: boolean | TipoRequisitoDefaultArgs<ExtArgs>
    articulos?: boolean | Norma$articulosArgs<ExtArgs>
    _count?: boolean | NormaCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["norma"]>

  export type NormaSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    codigo?: boolean
    titulo?: boolean
    tipoId?: boolean
    descripcion?: boolean
    fechaPublicacion?: boolean
    urlOficial?: boolean
    tipo?: boolean | TipoRequisitoDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["norma"]>

  export type NormaSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    codigo?: boolean
    titulo?: boolean
    tipoId?: boolean
    descripcion?: boolean
    fechaPublicacion?: boolean
    urlOficial?: boolean
    tipo?: boolean | TipoRequisitoDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["norma"]>

  export type NormaSelectScalar = {
    id?: boolean
    codigo?: boolean
    titulo?: boolean
    tipoId?: boolean
    descripcion?: boolean
    fechaPublicacion?: boolean
    urlOficial?: boolean
  }

  export type NormaOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "codigo" | "titulo" | "tipoId" | "descripcion" | "fechaPublicacion" | "urlOficial", ExtArgs["result"]["norma"]>
  export type NormaInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tipo?: boolean | TipoRequisitoDefaultArgs<ExtArgs>
    articulos?: boolean | Norma$articulosArgs<ExtArgs>
    _count?: boolean | NormaCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type NormaIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tipo?: boolean | TipoRequisitoDefaultArgs<ExtArgs>
  }
  export type NormaIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tipo?: boolean | TipoRequisitoDefaultArgs<ExtArgs>
  }

  export type $NormaPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Norma"
    objects: {
      tipo: Prisma.$TipoRequisitoPayload<ExtArgs>
      articulos: Prisma.$ArticuloPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      codigo: string
      titulo: string
      tipoId: number
      descripcion: string | null
      fechaPublicacion: Date | null
      urlOficial: string | null
    }, ExtArgs["result"]["norma"]>
    composites: {}
  }

  type NormaGetPayload<S extends boolean | null | undefined | NormaDefaultArgs> = $Result.GetResult<Prisma.$NormaPayload, S>

  type NormaCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<NormaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: NormaCountAggregateInputType | true
    }

  export interface NormaDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Norma'], meta: { name: 'Norma' } }
    /**
     * Find zero or one Norma that matches the filter.
     * @param {NormaFindUniqueArgs} args - Arguments to find a Norma
     * @example
     * // Get one Norma
     * const norma = await prisma.norma.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends NormaFindUniqueArgs>(args: SelectSubset<T, NormaFindUniqueArgs<ExtArgs>>): Prisma__NormaClient<$Result.GetResult<Prisma.$NormaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Norma that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {NormaFindUniqueOrThrowArgs} args - Arguments to find a Norma
     * @example
     * // Get one Norma
     * const norma = await prisma.norma.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends NormaFindUniqueOrThrowArgs>(args: SelectSubset<T, NormaFindUniqueOrThrowArgs<ExtArgs>>): Prisma__NormaClient<$Result.GetResult<Prisma.$NormaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Norma that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NormaFindFirstArgs} args - Arguments to find a Norma
     * @example
     * // Get one Norma
     * const norma = await prisma.norma.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends NormaFindFirstArgs>(args?: SelectSubset<T, NormaFindFirstArgs<ExtArgs>>): Prisma__NormaClient<$Result.GetResult<Prisma.$NormaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Norma that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NormaFindFirstOrThrowArgs} args - Arguments to find a Norma
     * @example
     * // Get one Norma
     * const norma = await prisma.norma.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends NormaFindFirstOrThrowArgs>(args?: SelectSubset<T, NormaFindFirstOrThrowArgs<ExtArgs>>): Prisma__NormaClient<$Result.GetResult<Prisma.$NormaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Normas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NormaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Normas
     * const normas = await prisma.norma.findMany()
     * 
     * // Get first 10 Normas
     * const normas = await prisma.norma.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const normaWithIdOnly = await prisma.norma.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends NormaFindManyArgs>(args?: SelectSubset<T, NormaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NormaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Norma.
     * @param {NormaCreateArgs} args - Arguments to create a Norma.
     * @example
     * // Create one Norma
     * const Norma = await prisma.norma.create({
     *   data: {
     *     // ... data to create a Norma
     *   }
     * })
     * 
     */
    create<T extends NormaCreateArgs>(args: SelectSubset<T, NormaCreateArgs<ExtArgs>>): Prisma__NormaClient<$Result.GetResult<Prisma.$NormaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Normas.
     * @param {NormaCreateManyArgs} args - Arguments to create many Normas.
     * @example
     * // Create many Normas
     * const norma = await prisma.norma.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends NormaCreateManyArgs>(args?: SelectSubset<T, NormaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Normas and returns the data saved in the database.
     * @param {NormaCreateManyAndReturnArgs} args - Arguments to create many Normas.
     * @example
     * // Create many Normas
     * const norma = await prisma.norma.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Normas and only return the `id`
     * const normaWithIdOnly = await prisma.norma.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends NormaCreateManyAndReturnArgs>(args?: SelectSubset<T, NormaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NormaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Norma.
     * @param {NormaDeleteArgs} args - Arguments to delete one Norma.
     * @example
     * // Delete one Norma
     * const Norma = await prisma.norma.delete({
     *   where: {
     *     // ... filter to delete one Norma
     *   }
     * })
     * 
     */
    delete<T extends NormaDeleteArgs>(args: SelectSubset<T, NormaDeleteArgs<ExtArgs>>): Prisma__NormaClient<$Result.GetResult<Prisma.$NormaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Norma.
     * @param {NormaUpdateArgs} args - Arguments to update one Norma.
     * @example
     * // Update one Norma
     * const norma = await prisma.norma.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends NormaUpdateArgs>(args: SelectSubset<T, NormaUpdateArgs<ExtArgs>>): Prisma__NormaClient<$Result.GetResult<Prisma.$NormaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Normas.
     * @param {NormaDeleteManyArgs} args - Arguments to filter Normas to delete.
     * @example
     * // Delete a few Normas
     * const { count } = await prisma.norma.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends NormaDeleteManyArgs>(args?: SelectSubset<T, NormaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Normas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NormaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Normas
     * const norma = await prisma.norma.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends NormaUpdateManyArgs>(args: SelectSubset<T, NormaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Normas and returns the data updated in the database.
     * @param {NormaUpdateManyAndReturnArgs} args - Arguments to update many Normas.
     * @example
     * // Update many Normas
     * const norma = await prisma.norma.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Normas and only return the `id`
     * const normaWithIdOnly = await prisma.norma.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends NormaUpdateManyAndReturnArgs>(args: SelectSubset<T, NormaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NormaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Norma.
     * @param {NormaUpsertArgs} args - Arguments to update or create a Norma.
     * @example
     * // Update or create a Norma
     * const norma = await prisma.norma.upsert({
     *   create: {
     *     // ... data to create a Norma
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Norma we want to update
     *   }
     * })
     */
    upsert<T extends NormaUpsertArgs>(args: SelectSubset<T, NormaUpsertArgs<ExtArgs>>): Prisma__NormaClient<$Result.GetResult<Prisma.$NormaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Normas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NormaCountArgs} args - Arguments to filter Normas to count.
     * @example
     * // Count the number of Normas
     * const count = await prisma.norma.count({
     *   where: {
     *     // ... the filter for the Normas we want to count
     *   }
     * })
    **/
    count<T extends NormaCountArgs>(
      args?: Subset<T, NormaCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], NormaCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Norma.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NormaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends NormaAggregateArgs>(args: Subset<T, NormaAggregateArgs>): Prisma.PrismaPromise<GetNormaAggregateType<T>>

    /**
     * Group by Norma.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NormaGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends NormaGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: NormaGroupByArgs['orderBy'] }
        : { orderBy?: NormaGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, NormaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetNormaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Norma model
   */
  readonly fields: NormaFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Norma.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__NormaClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    tipo<T extends TipoRequisitoDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TipoRequisitoDefaultArgs<ExtArgs>>): Prisma__TipoRequisitoClient<$Result.GetResult<Prisma.$TipoRequisitoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    articulos<T extends Norma$articulosArgs<ExtArgs> = {}>(args?: Subset<T, Norma$articulosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArticuloPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Norma model
   */
  interface NormaFieldRefs {
    readonly id: FieldRef<"Norma", 'Int'>
    readonly codigo: FieldRef<"Norma", 'String'>
    readonly titulo: FieldRef<"Norma", 'String'>
    readonly tipoId: FieldRef<"Norma", 'Int'>
    readonly descripcion: FieldRef<"Norma", 'String'>
    readonly fechaPublicacion: FieldRef<"Norma", 'DateTime'>
    readonly urlOficial: FieldRef<"Norma", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Norma findUnique
   */
  export type NormaFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Norma
     */
    select?: NormaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Norma
     */
    omit?: NormaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormaInclude<ExtArgs> | null
    /**
     * Filter, which Norma to fetch.
     */
    where: NormaWhereUniqueInput
  }

  /**
   * Norma findUniqueOrThrow
   */
  export type NormaFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Norma
     */
    select?: NormaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Norma
     */
    omit?: NormaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormaInclude<ExtArgs> | null
    /**
     * Filter, which Norma to fetch.
     */
    where: NormaWhereUniqueInput
  }

  /**
   * Norma findFirst
   */
  export type NormaFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Norma
     */
    select?: NormaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Norma
     */
    omit?: NormaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormaInclude<ExtArgs> | null
    /**
     * Filter, which Norma to fetch.
     */
    where?: NormaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Normas to fetch.
     */
    orderBy?: NormaOrderByWithRelationInput | NormaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Normas.
     */
    cursor?: NormaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Normas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Normas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Normas.
     */
    distinct?: NormaScalarFieldEnum | NormaScalarFieldEnum[]
  }

  /**
   * Norma findFirstOrThrow
   */
  export type NormaFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Norma
     */
    select?: NormaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Norma
     */
    omit?: NormaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormaInclude<ExtArgs> | null
    /**
     * Filter, which Norma to fetch.
     */
    where?: NormaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Normas to fetch.
     */
    orderBy?: NormaOrderByWithRelationInput | NormaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Normas.
     */
    cursor?: NormaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Normas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Normas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Normas.
     */
    distinct?: NormaScalarFieldEnum | NormaScalarFieldEnum[]
  }

  /**
   * Norma findMany
   */
  export type NormaFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Norma
     */
    select?: NormaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Norma
     */
    omit?: NormaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormaInclude<ExtArgs> | null
    /**
     * Filter, which Normas to fetch.
     */
    where?: NormaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Normas to fetch.
     */
    orderBy?: NormaOrderByWithRelationInput | NormaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Normas.
     */
    cursor?: NormaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Normas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Normas.
     */
    skip?: number
    distinct?: NormaScalarFieldEnum | NormaScalarFieldEnum[]
  }

  /**
   * Norma create
   */
  export type NormaCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Norma
     */
    select?: NormaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Norma
     */
    omit?: NormaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormaInclude<ExtArgs> | null
    /**
     * The data needed to create a Norma.
     */
    data: XOR<NormaCreateInput, NormaUncheckedCreateInput>
  }

  /**
   * Norma createMany
   */
  export type NormaCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Normas.
     */
    data: NormaCreateManyInput | NormaCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Norma createManyAndReturn
   */
  export type NormaCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Norma
     */
    select?: NormaSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Norma
     */
    omit?: NormaOmit<ExtArgs> | null
    /**
     * The data used to create many Normas.
     */
    data: NormaCreateManyInput | NormaCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormaIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Norma update
   */
  export type NormaUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Norma
     */
    select?: NormaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Norma
     */
    omit?: NormaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormaInclude<ExtArgs> | null
    /**
     * The data needed to update a Norma.
     */
    data: XOR<NormaUpdateInput, NormaUncheckedUpdateInput>
    /**
     * Choose, which Norma to update.
     */
    where: NormaWhereUniqueInput
  }

  /**
   * Norma updateMany
   */
  export type NormaUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Normas.
     */
    data: XOR<NormaUpdateManyMutationInput, NormaUncheckedUpdateManyInput>
    /**
     * Filter which Normas to update
     */
    where?: NormaWhereInput
    /**
     * Limit how many Normas to update.
     */
    limit?: number
  }

  /**
   * Norma updateManyAndReturn
   */
  export type NormaUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Norma
     */
    select?: NormaSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Norma
     */
    omit?: NormaOmit<ExtArgs> | null
    /**
     * The data used to update Normas.
     */
    data: XOR<NormaUpdateManyMutationInput, NormaUncheckedUpdateManyInput>
    /**
     * Filter which Normas to update
     */
    where?: NormaWhereInput
    /**
     * Limit how many Normas to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormaIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Norma upsert
   */
  export type NormaUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Norma
     */
    select?: NormaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Norma
     */
    omit?: NormaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormaInclude<ExtArgs> | null
    /**
     * The filter to search for the Norma to update in case it exists.
     */
    where: NormaWhereUniqueInput
    /**
     * In case the Norma found by the `where` argument doesn't exist, create a new Norma with this data.
     */
    create: XOR<NormaCreateInput, NormaUncheckedCreateInput>
    /**
     * In case the Norma was found with the provided `where` argument, update it with this data.
     */
    update: XOR<NormaUpdateInput, NormaUncheckedUpdateInput>
  }

  /**
   * Norma delete
   */
  export type NormaDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Norma
     */
    select?: NormaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Norma
     */
    omit?: NormaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormaInclude<ExtArgs> | null
    /**
     * Filter which Norma to delete.
     */
    where: NormaWhereUniqueInput
  }

  /**
   * Norma deleteMany
   */
  export type NormaDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Normas to delete
     */
    where?: NormaWhereInput
    /**
     * Limit how many Normas to delete.
     */
    limit?: number
  }

  /**
   * Norma.articulos
   */
  export type Norma$articulosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Articulo
     */
    select?: ArticuloSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Articulo
     */
    omit?: ArticuloOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArticuloInclude<ExtArgs> | null
    where?: ArticuloWhereInput
    orderBy?: ArticuloOrderByWithRelationInput | ArticuloOrderByWithRelationInput[]
    cursor?: ArticuloWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ArticuloScalarFieldEnum | ArticuloScalarFieldEnum[]
  }

  /**
   * Norma without action
   */
  export type NormaDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Norma
     */
    select?: NormaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Norma
     */
    omit?: NormaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormaInclude<ExtArgs> | null
  }


  /**
   * Model Articulo
   */

  export type AggregateArticulo = {
    _count: ArticuloCountAggregateOutputType | null
    _avg: ArticuloAvgAggregateOutputType | null
    _sum: ArticuloSumAggregateOutputType | null
    _min: ArticuloMinAggregateOutputType | null
    _max: ArticuloMaxAggregateOutputType | null
  }

  export type ArticuloAvgAggregateOutputType = {
    id: number | null
    normaId: number | null
  }

  export type ArticuloSumAggregateOutputType = {
    id: number | null
    normaId: number | null
  }

  export type ArticuloMinAggregateOutputType = {
    id: number | null
    normaId: number | null
    numero: string | null
    titulo: string | null
    texto: string | null
  }

  export type ArticuloMaxAggregateOutputType = {
    id: number | null
    normaId: number | null
    numero: string | null
    titulo: string | null
    texto: string | null
  }

  export type ArticuloCountAggregateOutputType = {
    id: number
    normaId: number
    numero: number
    titulo: number
    texto: number
    _all: number
  }


  export type ArticuloAvgAggregateInputType = {
    id?: true
    normaId?: true
  }

  export type ArticuloSumAggregateInputType = {
    id?: true
    normaId?: true
  }

  export type ArticuloMinAggregateInputType = {
    id?: true
    normaId?: true
    numero?: true
    titulo?: true
    texto?: true
  }

  export type ArticuloMaxAggregateInputType = {
    id?: true
    normaId?: true
    numero?: true
    titulo?: true
    texto?: true
  }

  export type ArticuloCountAggregateInputType = {
    id?: true
    normaId?: true
    numero?: true
    titulo?: true
    texto?: true
    _all?: true
  }

  export type ArticuloAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Articulo to aggregate.
     */
    where?: ArticuloWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Articulos to fetch.
     */
    orderBy?: ArticuloOrderByWithRelationInput | ArticuloOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ArticuloWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Articulos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Articulos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Articulos
    **/
    _count?: true | ArticuloCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ArticuloAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ArticuloSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ArticuloMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ArticuloMaxAggregateInputType
  }

  export type GetArticuloAggregateType<T extends ArticuloAggregateArgs> = {
        [P in keyof T & keyof AggregateArticulo]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateArticulo[P]>
      : GetScalarType<T[P], AggregateArticulo[P]>
  }




  export type ArticuloGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArticuloWhereInput
    orderBy?: ArticuloOrderByWithAggregationInput | ArticuloOrderByWithAggregationInput[]
    by: ArticuloScalarFieldEnum[] | ArticuloScalarFieldEnum
    having?: ArticuloScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ArticuloCountAggregateInputType | true
    _avg?: ArticuloAvgAggregateInputType
    _sum?: ArticuloSumAggregateInputType
    _min?: ArticuloMinAggregateInputType
    _max?: ArticuloMaxAggregateInputType
  }

  export type ArticuloGroupByOutputType = {
    id: number
    normaId: number
    numero: string | null
    titulo: string | null
    texto: string | null
    _count: ArticuloCountAggregateOutputType | null
    _avg: ArticuloAvgAggregateOutputType | null
    _sum: ArticuloSumAggregateOutputType | null
    _min: ArticuloMinAggregateOutputType | null
    _max: ArticuloMaxAggregateOutputType | null
  }

  type GetArticuloGroupByPayload<T extends ArticuloGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ArticuloGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ArticuloGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ArticuloGroupByOutputType[P]>
            : GetScalarType<T[P], ArticuloGroupByOutputType[P]>
        }
      >
    >


  export type ArticuloSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    normaId?: boolean
    numero?: boolean
    titulo?: boolean
    texto?: boolean
    norma?: boolean | NormaDefaultArgs<ExtArgs>
    requisitosCliente?: boolean | Articulo$requisitosClienteArgs<ExtArgs>
    _count?: boolean | ArticuloCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["articulo"]>

  export type ArticuloSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    normaId?: boolean
    numero?: boolean
    titulo?: boolean
    texto?: boolean
    norma?: boolean | NormaDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["articulo"]>

  export type ArticuloSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    normaId?: boolean
    numero?: boolean
    titulo?: boolean
    texto?: boolean
    norma?: boolean | NormaDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["articulo"]>

  export type ArticuloSelectScalar = {
    id?: boolean
    normaId?: boolean
    numero?: boolean
    titulo?: boolean
    texto?: boolean
  }

  export type ArticuloOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "normaId" | "numero" | "titulo" | "texto", ExtArgs["result"]["articulo"]>
  export type ArticuloInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    norma?: boolean | NormaDefaultArgs<ExtArgs>
    requisitosCliente?: boolean | Articulo$requisitosClienteArgs<ExtArgs>
    _count?: boolean | ArticuloCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ArticuloIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    norma?: boolean | NormaDefaultArgs<ExtArgs>
  }
  export type ArticuloIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    norma?: boolean | NormaDefaultArgs<ExtArgs>
  }

  export type $ArticuloPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Articulo"
    objects: {
      norma: Prisma.$NormaPayload<ExtArgs>
      requisitosCliente: Prisma.$RequisitoClientePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      normaId: number
      numero: string | null
      titulo: string | null
      texto: string | null
    }, ExtArgs["result"]["articulo"]>
    composites: {}
  }

  type ArticuloGetPayload<S extends boolean | null | undefined | ArticuloDefaultArgs> = $Result.GetResult<Prisma.$ArticuloPayload, S>

  type ArticuloCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ArticuloFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ArticuloCountAggregateInputType | true
    }

  export interface ArticuloDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Articulo'], meta: { name: 'Articulo' } }
    /**
     * Find zero or one Articulo that matches the filter.
     * @param {ArticuloFindUniqueArgs} args - Arguments to find a Articulo
     * @example
     * // Get one Articulo
     * const articulo = await prisma.articulo.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ArticuloFindUniqueArgs>(args: SelectSubset<T, ArticuloFindUniqueArgs<ExtArgs>>): Prisma__ArticuloClient<$Result.GetResult<Prisma.$ArticuloPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Articulo that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ArticuloFindUniqueOrThrowArgs} args - Arguments to find a Articulo
     * @example
     * // Get one Articulo
     * const articulo = await prisma.articulo.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ArticuloFindUniqueOrThrowArgs>(args: SelectSubset<T, ArticuloFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ArticuloClient<$Result.GetResult<Prisma.$ArticuloPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Articulo that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArticuloFindFirstArgs} args - Arguments to find a Articulo
     * @example
     * // Get one Articulo
     * const articulo = await prisma.articulo.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ArticuloFindFirstArgs>(args?: SelectSubset<T, ArticuloFindFirstArgs<ExtArgs>>): Prisma__ArticuloClient<$Result.GetResult<Prisma.$ArticuloPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Articulo that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArticuloFindFirstOrThrowArgs} args - Arguments to find a Articulo
     * @example
     * // Get one Articulo
     * const articulo = await prisma.articulo.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ArticuloFindFirstOrThrowArgs>(args?: SelectSubset<T, ArticuloFindFirstOrThrowArgs<ExtArgs>>): Prisma__ArticuloClient<$Result.GetResult<Prisma.$ArticuloPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Articulos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArticuloFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Articulos
     * const articulos = await prisma.articulo.findMany()
     * 
     * // Get first 10 Articulos
     * const articulos = await prisma.articulo.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const articuloWithIdOnly = await prisma.articulo.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ArticuloFindManyArgs>(args?: SelectSubset<T, ArticuloFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArticuloPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Articulo.
     * @param {ArticuloCreateArgs} args - Arguments to create a Articulo.
     * @example
     * // Create one Articulo
     * const Articulo = await prisma.articulo.create({
     *   data: {
     *     // ... data to create a Articulo
     *   }
     * })
     * 
     */
    create<T extends ArticuloCreateArgs>(args: SelectSubset<T, ArticuloCreateArgs<ExtArgs>>): Prisma__ArticuloClient<$Result.GetResult<Prisma.$ArticuloPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Articulos.
     * @param {ArticuloCreateManyArgs} args - Arguments to create many Articulos.
     * @example
     * // Create many Articulos
     * const articulo = await prisma.articulo.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ArticuloCreateManyArgs>(args?: SelectSubset<T, ArticuloCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Articulos and returns the data saved in the database.
     * @param {ArticuloCreateManyAndReturnArgs} args - Arguments to create many Articulos.
     * @example
     * // Create many Articulos
     * const articulo = await prisma.articulo.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Articulos and only return the `id`
     * const articuloWithIdOnly = await prisma.articulo.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ArticuloCreateManyAndReturnArgs>(args?: SelectSubset<T, ArticuloCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArticuloPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Articulo.
     * @param {ArticuloDeleteArgs} args - Arguments to delete one Articulo.
     * @example
     * // Delete one Articulo
     * const Articulo = await prisma.articulo.delete({
     *   where: {
     *     // ... filter to delete one Articulo
     *   }
     * })
     * 
     */
    delete<T extends ArticuloDeleteArgs>(args: SelectSubset<T, ArticuloDeleteArgs<ExtArgs>>): Prisma__ArticuloClient<$Result.GetResult<Prisma.$ArticuloPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Articulo.
     * @param {ArticuloUpdateArgs} args - Arguments to update one Articulo.
     * @example
     * // Update one Articulo
     * const articulo = await prisma.articulo.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ArticuloUpdateArgs>(args: SelectSubset<T, ArticuloUpdateArgs<ExtArgs>>): Prisma__ArticuloClient<$Result.GetResult<Prisma.$ArticuloPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Articulos.
     * @param {ArticuloDeleteManyArgs} args - Arguments to filter Articulos to delete.
     * @example
     * // Delete a few Articulos
     * const { count } = await prisma.articulo.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ArticuloDeleteManyArgs>(args?: SelectSubset<T, ArticuloDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Articulos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArticuloUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Articulos
     * const articulo = await prisma.articulo.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ArticuloUpdateManyArgs>(args: SelectSubset<T, ArticuloUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Articulos and returns the data updated in the database.
     * @param {ArticuloUpdateManyAndReturnArgs} args - Arguments to update many Articulos.
     * @example
     * // Update many Articulos
     * const articulo = await prisma.articulo.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Articulos and only return the `id`
     * const articuloWithIdOnly = await prisma.articulo.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ArticuloUpdateManyAndReturnArgs>(args: SelectSubset<T, ArticuloUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArticuloPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Articulo.
     * @param {ArticuloUpsertArgs} args - Arguments to update or create a Articulo.
     * @example
     * // Update or create a Articulo
     * const articulo = await prisma.articulo.upsert({
     *   create: {
     *     // ... data to create a Articulo
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Articulo we want to update
     *   }
     * })
     */
    upsert<T extends ArticuloUpsertArgs>(args: SelectSubset<T, ArticuloUpsertArgs<ExtArgs>>): Prisma__ArticuloClient<$Result.GetResult<Prisma.$ArticuloPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Articulos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArticuloCountArgs} args - Arguments to filter Articulos to count.
     * @example
     * // Count the number of Articulos
     * const count = await prisma.articulo.count({
     *   where: {
     *     // ... the filter for the Articulos we want to count
     *   }
     * })
    **/
    count<T extends ArticuloCountArgs>(
      args?: Subset<T, ArticuloCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ArticuloCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Articulo.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArticuloAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ArticuloAggregateArgs>(args: Subset<T, ArticuloAggregateArgs>): Prisma.PrismaPromise<GetArticuloAggregateType<T>>

    /**
     * Group by Articulo.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArticuloGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ArticuloGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ArticuloGroupByArgs['orderBy'] }
        : { orderBy?: ArticuloGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ArticuloGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetArticuloGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Articulo model
   */
  readonly fields: ArticuloFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Articulo.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ArticuloClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    norma<T extends NormaDefaultArgs<ExtArgs> = {}>(args?: Subset<T, NormaDefaultArgs<ExtArgs>>): Prisma__NormaClient<$Result.GetResult<Prisma.$NormaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    requisitosCliente<T extends Articulo$requisitosClienteArgs<ExtArgs> = {}>(args?: Subset<T, Articulo$requisitosClienteArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RequisitoClientePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Articulo model
   */
  interface ArticuloFieldRefs {
    readonly id: FieldRef<"Articulo", 'Int'>
    readonly normaId: FieldRef<"Articulo", 'Int'>
    readonly numero: FieldRef<"Articulo", 'String'>
    readonly titulo: FieldRef<"Articulo", 'String'>
    readonly texto: FieldRef<"Articulo", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Articulo findUnique
   */
  export type ArticuloFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Articulo
     */
    select?: ArticuloSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Articulo
     */
    omit?: ArticuloOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArticuloInclude<ExtArgs> | null
    /**
     * Filter, which Articulo to fetch.
     */
    where: ArticuloWhereUniqueInput
  }

  /**
   * Articulo findUniqueOrThrow
   */
  export type ArticuloFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Articulo
     */
    select?: ArticuloSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Articulo
     */
    omit?: ArticuloOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArticuloInclude<ExtArgs> | null
    /**
     * Filter, which Articulo to fetch.
     */
    where: ArticuloWhereUniqueInput
  }

  /**
   * Articulo findFirst
   */
  export type ArticuloFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Articulo
     */
    select?: ArticuloSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Articulo
     */
    omit?: ArticuloOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArticuloInclude<ExtArgs> | null
    /**
     * Filter, which Articulo to fetch.
     */
    where?: ArticuloWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Articulos to fetch.
     */
    orderBy?: ArticuloOrderByWithRelationInput | ArticuloOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Articulos.
     */
    cursor?: ArticuloWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Articulos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Articulos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Articulos.
     */
    distinct?: ArticuloScalarFieldEnum | ArticuloScalarFieldEnum[]
  }

  /**
   * Articulo findFirstOrThrow
   */
  export type ArticuloFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Articulo
     */
    select?: ArticuloSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Articulo
     */
    omit?: ArticuloOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArticuloInclude<ExtArgs> | null
    /**
     * Filter, which Articulo to fetch.
     */
    where?: ArticuloWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Articulos to fetch.
     */
    orderBy?: ArticuloOrderByWithRelationInput | ArticuloOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Articulos.
     */
    cursor?: ArticuloWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Articulos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Articulos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Articulos.
     */
    distinct?: ArticuloScalarFieldEnum | ArticuloScalarFieldEnum[]
  }

  /**
   * Articulo findMany
   */
  export type ArticuloFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Articulo
     */
    select?: ArticuloSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Articulo
     */
    omit?: ArticuloOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArticuloInclude<ExtArgs> | null
    /**
     * Filter, which Articulos to fetch.
     */
    where?: ArticuloWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Articulos to fetch.
     */
    orderBy?: ArticuloOrderByWithRelationInput | ArticuloOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Articulos.
     */
    cursor?: ArticuloWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Articulos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Articulos.
     */
    skip?: number
    distinct?: ArticuloScalarFieldEnum | ArticuloScalarFieldEnum[]
  }

  /**
   * Articulo create
   */
  export type ArticuloCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Articulo
     */
    select?: ArticuloSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Articulo
     */
    omit?: ArticuloOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArticuloInclude<ExtArgs> | null
    /**
     * The data needed to create a Articulo.
     */
    data: XOR<ArticuloCreateInput, ArticuloUncheckedCreateInput>
  }

  /**
   * Articulo createMany
   */
  export type ArticuloCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Articulos.
     */
    data: ArticuloCreateManyInput | ArticuloCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Articulo createManyAndReturn
   */
  export type ArticuloCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Articulo
     */
    select?: ArticuloSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Articulo
     */
    omit?: ArticuloOmit<ExtArgs> | null
    /**
     * The data used to create many Articulos.
     */
    data: ArticuloCreateManyInput | ArticuloCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArticuloIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Articulo update
   */
  export type ArticuloUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Articulo
     */
    select?: ArticuloSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Articulo
     */
    omit?: ArticuloOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArticuloInclude<ExtArgs> | null
    /**
     * The data needed to update a Articulo.
     */
    data: XOR<ArticuloUpdateInput, ArticuloUncheckedUpdateInput>
    /**
     * Choose, which Articulo to update.
     */
    where: ArticuloWhereUniqueInput
  }

  /**
   * Articulo updateMany
   */
  export type ArticuloUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Articulos.
     */
    data: XOR<ArticuloUpdateManyMutationInput, ArticuloUncheckedUpdateManyInput>
    /**
     * Filter which Articulos to update
     */
    where?: ArticuloWhereInput
    /**
     * Limit how many Articulos to update.
     */
    limit?: number
  }

  /**
   * Articulo updateManyAndReturn
   */
  export type ArticuloUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Articulo
     */
    select?: ArticuloSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Articulo
     */
    omit?: ArticuloOmit<ExtArgs> | null
    /**
     * The data used to update Articulos.
     */
    data: XOR<ArticuloUpdateManyMutationInput, ArticuloUncheckedUpdateManyInput>
    /**
     * Filter which Articulos to update
     */
    where?: ArticuloWhereInput
    /**
     * Limit how many Articulos to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArticuloIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Articulo upsert
   */
  export type ArticuloUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Articulo
     */
    select?: ArticuloSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Articulo
     */
    omit?: ArticuloOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArticuloInclude<ExtArgs> | null
    /**
     * The filter to search for the Articulo to update in case it exists.
     */
    where: ArticuloWhereUniqueInput
    /**
     * In case the Articulo found by the `where` argument doesn't exist, create a new Articulo with this data.
     */
    create: XOR<ArticuloCreateInput, ArticuloUncheckedCreateInput>
    /**
     * In case the Articulo was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ArticuloUpdateInput, ArticuloUncheckedUpdateInput>
  }

  /**
   * Articulo delete
   */
  export type ArticuloDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Articulo
     */
    select?: ArticuloSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Articulo
     */
    omit?: ArticuloOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArticuloInclude<ExtArgs> | null
    /**
     * Filter which Articulo to delete.
     */
    where: ArticuloWhereUniqueInput
  }

  /**
   * Articulo deleteMany
   */
  export type ArticuloDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Articulos to delete
     */
    where?: ArticuloWhereInput
    /**
     * Limit how many Articulos to delete.
     */
    limit?: number
  }

  /**
   * Articulo.requisitosCliente
   */
  export type Articulo$requisitosClienteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RequisitoCliente
     */
    select?: RequisitoClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RequisitoCliente
     */
    omit?: RequisitoClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequisitoClienteInclude<ExtArgs> | null
    where?: RequisitoClienteWhereInput
    orderBy?: RequisitoClienteOrderByWithRelationInput | RequisitoClienteOrderByWithRelationInput[]
    cursor?: RequisitoClienteWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RequisitoClienteScalarFieldEnum | RequisitoClienteScalarFieldEnum[]
  }

  /**
   * Articulo without action
   */
  export type ArticuloDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Articulo
     */
    select?: ArticuloSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Articulo
     */
    omit?: ArticuloOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArticuloInclude<ExtArgs> | null
  }


  /**
   * Model Estado
   */

  export type AggregateEstado = {
    _count: EstadoCountAggregateOutputType | null
    _avg: EstadoAvgAggregateOutputType | null
    _sum: EstadoSumAggregateOutputType | null
    _min: EstadoMinAggregateOutputType | null
    _max: EstadoMaxAggregateOutputType | null
  }

  export type EstadoAvgAggregateOutputType = {
    id: number | null
    orden: number | null
  }

  export type EstadoSumAggregateOutputType = {
    id: number | null
    orden: number | null
  }

  export type EstadoMinAggregateOutputType = {
    id: number | null
    nombre: string | null
    colorHex: string | null
    orden: number | null
  }

  export type EstadoMaxAggregateOutputType = {
    id: number | null
    nombre: string | null
    colorHex: string | null
    orden: number | null
  }

  export type EstadoCountAggregateOutputType = {
    id: number
    nombre: number
    colorHex: number
    orden: number
    _all: number
  }


  export type EstadoAvgAggregateInputType = {
    id?: true
    orden?: true
  }

  export type EstadoSumAggregateInputType = {
    id?: true
    orden?: true
  }

  export type EstadoMinAggregateInputType = {
    id?: true
    nombre?: true
    colorHex?: true
    orden?: true
  }

  export type EstadoMaxAggregateInputType = {
    id?: true
    nombre?: true
    colorHex?: true
    orden?: true
  }

  export type EstadoCountAggregateInputType = {
    id?: true
    nombre?: true
    colorHex?: true
    orden?: true
    _all?: true
  }

  export type EstadoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Estado to aggregate.
     */
    where?: EstadoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Estados to fetch.
     */
    orderBy?: EstadoOrderByWithRelationInput | EstadoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: EstadoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Estados from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Estados.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Estados
    **/
    _count?: true | EstadoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: EstadoAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: EstadoSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: EstadoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: EstadoMaxAggregateInputType
  }

  export type GetEstadoAggregateType<T extends EstadoAggregateArgs> = {
        [P in keyof T & keyof AggregateEstado]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateEstado[P]>
      : GetScalarType<T[P], AggregateEstado[P]>
  }




  export type EstadoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EstadoWhereInput
    orderBy?: EstadoOrderByWithAggregationInput | EstadoOrderByWithAggregationInput[]
    by: EstadoScalarFieldEnum[] | EstadoScalarFieldEnum
    having?: EstadoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: EstadoCountAggregateInputType | true
    _avg?: EstadoAvgAggregateInputType
    _sum?: EstadoSumAggregateInputType
    _min?: EstadoMinAggregateInputType
    _max?: EstadoMaxAggregateInputType
  }

  export type EstadoGroupByOutputType = {
    id: number
    nombre: string
    colorHex: string | null
    orden: number | null
    _count: EstadoCountAggregateOutputType | null
    _avg: EstadoAvgAggregateOutputType | null
    _sum: EstadoSumAggregateOutputType | null
    _min: EstadoMinAggregateOutputType | null
    _max: EstadoMaxAggregateOutputType | null
  }

  type GetEstadoGroupByPayload<T extends EstadoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<EstadoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof EstadoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], EstadoGroupByOutputType[P]>
            : GetScalarType<T[P], EstadoGroupByOutputType[P]>
        }
      >
    >


  export type EstadoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    colorHex?: boolean
    orden?: boolean
    requisitos?: boolean | Estado$requisitosArgs<ExtArgs>
    bitacorasAnterior?: boolean | Estado$bitacorasAnteriorArgs<ExtArgs>
    bitacorasNuevo?: boolean | Estado$bitacorasNuevoArgs<ExtArgs>
    _count?: boolean | EstadoCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["estado"]>

  export type EstadoSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    colorHex?: boolean
    orden?: boolean
  }, ExtArgs["result"]["estado"]>

  export type EstadoSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    colorHex?: boolean
    orden?: boolean
  }, ExtArgs["result"]["estado"]>

  export type EstadoSelectScalar = {
    id?: boolean
    nombre?: boolean
    colorHex?: boolean
    orden?: boolean
  }

  export type EstadoOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nombre" | "colorHex" | "orden", ExtArgs["result"]["estado"]>
  export type EstadoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    requisitos?: boolean | Estado$requisitosArgs<ExtArgs>
    bitacorasAnterior?: boolean | Estado$bitacorasAnteriorArgs<ExtArgs>
    bitacorasNuevo?: boolean | Estado$bitacorasNuevoArgs<ExtArgs>
    _count?: boolean | EstadoCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type EstadoIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type EstadoIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $EstadoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Estado"
    objects: {
      requisitos: Prisma.$RequisitoClientePayload<ExtArgs>[]
      bitacorasAnterior: Prisma.$BitacoraEstadoPayload<ExtArgs>[]
      bitacorasNuevo: Prisma.$BitacoraEstadoPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      nombre: string
      colorHex: string | null
      orden: number | null
    }, ExtArgs["result"]["estado"]>
    composites: {}
  }

  type EstadoGetPayload<S extends boolean | null | undefined | EstadoDefaultArgs> = $Result.GetResult<Prisma.$EstadoPayload, S>

  type EstadoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<EstadoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: EstadoCountAggregateInputType | true
    }

  export interface EstadoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Estado'], meta: { name: 'Estado' } }
    /**
     * Find zero or one Estado that matches the filter.
     * @param {EstadoFindUniqueArgs} args - Arguments to find a Estado
     * @example
     * // Get one Estado
     * const estado = await prisma.estado.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends EstadoFindUniqueArgs>(args: SelectSubset<T, EstadoFindUniqueArgs<ExtArgs>>): Prisma__EstadoClient<$Result.GetResult<Prisma.$EstadoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Estado that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {EstadoFindUniqueOrThrowArgs} args - Arguments to find a Estado
     * @example
     * // Get one Estado
     * const estado = await prisma.estado.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends EstadoFindUniqueOrThrowArgs>(args: SelectSubset<T, EstadoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__EstadoClient<$Result.GetResult<Prisma.$EstadoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Estado that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EstadoFindFirstArgs} args - Arguments to find a Estado
     * @example
     * // Get one Estado
     * const estado = await prisma.estado.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends EstadoFindFirstArgs>(args?: SelectSubset<T, EstadoFindFirstArgs<ExtArgs>>): Prisma__EstadoClient<$Result.GetResult<Prisma.$EstadoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Estado that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EstadoFindFirstOrThrowArgs} args - Arguments to find a Estado
     * @example
     * // Get one Estado
     * const estado = await prisma.estado.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends EstadoFindFirstOrThrowArgs>(args?: SelectSubset<T, EstadoFindFirstOrThrowArgs<ExtArgs>>): Prisma__EstadoClient<$Result.GetResult<Prisma.$EstadoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Estados that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EstadoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Estados
     * const estados = await prisma.estado.findMany()
     * 
     * // Get first 10 Estados
     * const estados = await prisma.estado.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const estadoWithIdOnly = await prisma.estado.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends EstadoFindManyArgs>(args?: SelectSubset<T, EstadoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EstadoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Estado.
     * @param {EstadoCreateArgs} args - Arguments to create a Estado.
     * @example
     * // Create one Estado
     * const Estado = await prisma.estado.create({
     *   data: {
     *     // ... data to create a Estado
     *   }
     * })
     * 
     */
    create<T extends EstadoCreateArgs>(args: SelectSubset<T, EstadoCreateArgs<ExtArgs>>): Prisma__EstadoClient<$Result.GetResult<Prisma.$EstadoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Estados.
     * @param {EstadoCreateManyArgs} args - Arguments to create many Estados.
     * @example
     * // Create many Estados
     * const estado = await prisma.estado.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends EstadoCreateManyArgs>(args?: SelectSubset<T, EstadoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Estados and returns the data saved in the database.
     * @param {EstadoCreateManyAndReturnArgs} args - Arguments to create many Estados.
     * @example
     * // Create many Estados
     * const estado = await prisma.estado.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Estados and only return the `id`
     * const estadoWithIdOnly = await prisma.estado.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends EstadoCreateManyAndReturnArgs>(args?: SelectSubset<T, EstadoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EstadoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Estado.
     * @param {EstadoDeleteArgs} args - Arguments to delete one Estado.
     * @example
     * // Delete one Estado
     * const Estado = await prisma.estado.delete({
     *   where: {
     *     // ... filter to delete one Estado
     *   }
     * })
     * 
     */
    delete<T extends EstadoDeleteArgs>(args: SelectSubset<T, EstadoDeleteArgs<ExtArgs>>): Prisma__EstadoClient<$Result.GetResult<Prisma.$EstadoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Estado.
     * @param {EstadoUpdateArgs} args - Arguments to update one Estado.
     * @example
     * // Update one Estado
     * const estado = await prisma.estado.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends EstadoUpdateArgs>(args: SelectSubset<T, EstadoUpdateArgs<ExtArgs>>): Prisma__EstadoClient<$Result.GetResult<Prisma.$EstadoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Estados.
     * @param {EstadoDeleteManyArgs} args - Arguments to filter Estados to delete.
     * @example
     * // Delete a few Estados
     * const { count } = await prisma.estado.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends EstadoDeleteManyArgs>(args?: SelectSubset<T, EstadoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Estados.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EstadoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Estados
     * const estado = await prisma.estado.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends EstadoUpdateManyArgs>(args: SelectSubset<T, EstadoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Estados and returns the data updated in the database.
     * @param {EstadoUpdateManyAndReturnArgs} args - Arguments to update many Estados.
     * @example
     * // Update many Estados
     * const estado = await prisma.estado.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Estados and only return the `id`
     * const estadoWithIdOnly = await prisma.estado.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends EstadoUpdateManyAndReturnArgs>(args: SelectSubset<T, EstadoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EstadoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Estado.
     * @param {EstadoUpsertArgs} args - Arguments to update or create a Estado.
     * @example
     * // Update or create a Estado
     * const estado = await prisma.estado.upsert({
     *   create: {
     *     // ... data to create a Estado
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Estado we want to update
     *   }
     * })
     */
    upsert<T extends EstadoUpsertArgs>(args: SelectSubset<T, EstadoUpsertArgs<ExtArgs>>): Prisma__EstadoClient<$Result.GetResult<Prisma.$EstadoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Estados.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EstadoCountArgs} args - Arguments to filter Estados to count.
     * @example
     * // Count the number of Estados
     * const count = await prisma.estado.count({
     *   where: {
     *     // ... the filter for the Estados we want to count
     *   }
     * })
    **/
    count<T extends EstadoCountArgs>(
      args?: Subset<T, EstadoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], EstadoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Estado.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EstadoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends EstadoAggregateArgs>(args: Subset<T, EstadoAggregateArgs>): Prisma.PrismaPromise<GetEstadoAggregateType<T>>

    /**
     * Group by Estado.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EstadoGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends EstadoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: EstadoGroupByArgs['orderBy'] }
        : { orderBy?: EstadoGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, EstadoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEstadoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Estado model
   */
  readonly fields: EstadoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Estado.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__EstadoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    requisitos<T extends Estado$requisitosArgs<ExtArgs> = {}>(args?: Subset<T, Estado$requisitosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RequisitoClientePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    bitacorasAnterior<T extends Estado$bitacorasAnteriorArgs<ExtArgs> = {}>(args?: Subset<T, Estado$bitacorasAnteriorArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BitacoraEstadoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    bitacorasNuevo<T extends Estado$bitacorasNuevoArgs<ExtArgs> = {}>(args?: Subset<T, Estado$bitacorasNuevoArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BitacoraEstadoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Estado model
   */
  interface EstadoFieldRefs {
    readonly id: FieldRef<"Estado", 'Int'>
    readonly nombre: FieldRef<"Estado", 'String'>
    readonly colorHex: FieldRef<"Estado", 'String'>
    readonly orden: FieldRef<"Estado", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Estado findUnique
   */
  export type EstadoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Estado
     */
    select?: EstadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Estado
     */
    omit?: EstadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EstadoInclude<ExtArgs> | null
    /**
     * Filter, which Estado to fetch.
     */
    where: EstadoWhereUniqueInput
  }

  /**
   * Estado findUniqueOrThrow
   */
  export type EstadoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Estado
     */
    select?: EstadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Estado
     */
    omit?: EstadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EstadoInclude<ExtArgs> | null
    /**
     * Filter, which Estado to fetch.
     */
    where: EstadoWhereUniqueInput
  }

  /**
   * Estado findFirst
   */
  export type EstadoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Estado
     */
    select?: EstadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Estado
     */
    omit?: EstadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EstadoInclude<ExtArgs> | null
    /**
     * Filter, which Estado to fetch.
     */
    where?: EstadoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Estados to fetch.
     */
    orderBy?: EstadoOrderByWithRelationInput | EstadoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Estados.
     */
    cursor?: EstadoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Estados from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Estados.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Estados.
     */
    distinct?: EstadoScalarFieldEnum | EstadoScalarFieldEnum[]
  }

  /**
   * Estado findFirstOrThrow
   */
  export type EstadoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Estado
     */
    select?: EstadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Estado
     */
    omit?: EstadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EstadoInclude<ExtArgs> | null
    /**
     * Filter, which Estado to fetch.
     */
    where?: EstadoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Estados to fetch.
     */
    orderBy?: EstadoOrderByWithRelationInput | EstadoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Estados.
     */
    cursor?: EstadoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Estados from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Estados.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Estados.
     */
    distinct?: EstadoScalarFieldEnum | EstadoScalarFieldEnum[]
  }

  /**
   * Estado findMany
   */
  export type EstadoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Estado
     */
    select?: EstadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Estado
     */
    omit?: EstadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EstadoInclude<ExtArgs> | null
    /**
     * Filter, which Estados to fetch.
     */
    where?: EstadoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Estados to fetch.
     */
    orderBy?: EstadoOrderByWithRelationInput | EstadoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Estados.
     */
    cursor?: EstadoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Estados from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Estados.
     */
    skip?: number
    distinct?: EstadoScalarFieldEnum | EstadoScalarFieldEnum[]
  }

  /**
   * Estado create
   */
  export type EstadoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Estado
     */
    select?: EstadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Estado
     */
    omit?: EstadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EstadoInclude<ExtArgs> | null
    /**
     * The data needed to create a Estado.
     */
    data: XOR<EstadoCreateInput, EstadoUncheckedCreateInput>
  }

  /**
   * Estado createMany
   */
  export type EstadoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Estados.
     */
    data: EstadoCreateManyInput | EstadoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Estado createManyAndReturn
   */
  export type EstadoCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Estado
     */
    select?: EstadoSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Estado
     */
    omit?: EstadoOmit<ExtArgs> | null
    /**
     * The data used to create many Estados.
     */
    data: EstadoCreateManyInput | EstadoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Estado update
   */
  export type EstadoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Estado
     */
    select?: EstadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Estado
     */
    omit?: EstadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EstadoInclude<ExtArgs> | null
    /**
     * The data needed to update a Estado.
     */
    data: XOR<EstadoUpdateInput, EstadoUncheckedUpdateInput>
    /**
     * Choose, which Estado to update.
     */
    where: EstadoWhereUniqueInput
  }

  /**
   * Estado updateMany
   */
  export type EstadoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Estados.
     */
    data: XOR<EstadoUpdateManyMutationInput, EstadoUncheckedUpdateManyInput>
    /**
     * Filter which Estados to update
     */
    where?: EstadoWhereInput
    /**
     * Limit how many Estados to update.
     */
    limit?: number
  }

  /**
   * Estado updateManyAndReturn
   */
  export type EstadoUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Estado
     */
    select?: EstadoSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Estado
     */
    omit?: EstadoOmit<ExtArgs> | null
    /**
     * The data used to update Estados.
     */
    data: XOR<EstadoUpdateManyMutationInput, EstadoUncheckedUpdateManyInput>
    /**
     * Filter which Estados to update
     */
    where?: EstadoWhereInput
    /**
     * Limit how many Estados to update.
     */
    limit?: number
  }

  /**
   * Estado upsert
   */
  export type EstadoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Estado
     */
    select?: EstadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Estado
     */
    omit?: EstadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EstadoInclude<ExtArgs> | null
    /**
     * The filter to search for the Estado to update in case it exists.
     */
    where: EstadoWhereUniqueInput
    /**
     * In case the Estado found by the `where` argument doesn't exist, create a new Estado with this data.
     */
    create: XOR<EstadoCreateInput, EstadoUncheckedCreateInput>
    /**
     * In case the Estado was found with the provided `where` argument, update it with this data.
     */
    update: XOR<EstadoUpdateInput, EstadoUncheckedUpdateInput>
  }

  /**
   * Estado delete
   */
  export type EstadoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Estado
     */
    select?: EstadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Estado
     */
    omit?: EstadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EstadoInclude<ExtArgs> | null
    /**
     * Filter which Estado to delete.
     */
    where: EstadoWhereUniqueInput
  }

  /**
   * Estado deleteMany
   */
  export type EstadoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Estados to delete
     */
    where?: EstadoWhereInput
    /**
     * Limit how many Estados to delete.
     */
    limit?: number
  }

  /**
   * Estado.requisitos
   */
  export type Estado$requisitosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RequisitoCliente
     */
    select?: RequisitoClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RequisitoCliente
     */
    omit?: RequisitoClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequisitoClienteInclude<ExtArgs> | null
    where?: RequisitoClienteWhereInput
    orderBy?: RequisitoClienteOrderByWithRelationInput | RequisitoClienteOrderByWithRelationInput[]
    cursor?: RequisitoClienteWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RequisitoClienteScalarFieldEnum | RequisitoClienteScalarFieldEnum[]
  }

  /**
   * Estado.bitacorasAnterior
   */
  export type Estado$bitacorasAnteriorArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BitacoraEstado
     */
    select?: BitacoraEstadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BitacoraEstado
     */
    omit?: BitacoraEstadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BitacoraEstadoInclude<ExtArgs> | null
    where?: BitacoraEstadoWhereInput
    orderBy?: BitacoraEstadoOrderByWithRelationInput | BitacoraEstadoOrderByWithRelationInput[]
    cursor?: BitacoraEstadoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BitacoraEstadoScalarFieldEnum | BitacoraEstadoScalarFieldEnum[]
  }

  /**
   * Estado.bitacorasNuevo
   */
  export type Estado$bitacorasNuevoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BitacoraEstado
     */
    select?: BitacoraEstadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BitacoraEstado
     */
    omit?: BitacoraEstadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BitacoraEstadoInclude<ExtArgs> | null
    where?: BitacoraEstadoWhereInput
    orderBy?: BitacoraEstadoOrderByWithRelationInput | BitacoraEstadoOrderByWithRelationInput[]
    cursor?: BitacoraEstadoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BitacoraEstadoScalarFieldEnum | BitacoraEstadoScalarFieldEnum[]
  }

  /**
   * Estado without action
   */
  export type EstadoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Estado
     */
    select?: EstadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Estado
     */
    omit?: EstadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EstadoInclude<ExtArgs> | null
  }


  /**
   * Model RequisitoCliente
   */

  export type AggregateRequisitoCliente = {
    _count: RequisitoClienteCountAggregateOutputType | null
    _avg: RequisitoClienteAvgAggregateOutputType | null
    _sum: RequisitoClienteSumAggregateOutputType | null
    _min: RequisitoClienteMinAggregateOutputType | null
    _max: RequisitoClienteMaxAggregateOutputType | null
  }

  export type RequisitoClienteAvgAggregateOutputType = {
    id: number | null
    clienteId: number | null
    articuloId: number | null
    estadoId: number | null
  }

  export type RequisitoClienteSumAggregateOutputType = {
    id: number | null
    clienteId: number | null
    articuloId: number | null
    estadoId: number | null
  }

  export type RequisitoClienteMinAggregateOutputType = {
    id: number | null
    clienteId: number | null
    articuloId: number | null
    estadoId: number | null
    nombreDocEntregado: string | null
    fechaEntrega: Date | null
    evidenciaUrl: string | null
    observaciones: string | null
    actualizadoEn: Date | null
  }

  export type RequisitoClienteMaxAggregateOutputType = {
    id: number | null
    clienteId: number | null
    articuloId: number | null
    estadoId: number | null
    nombreDocEntregado: string | null
    fechaEntrega: Date | null
    evidenciaUrl: string | null
    observaciones: string | null
    actualizadoEn: Date | null
  }

  export type RequisitoClienteCountAggregateOutputType = {
    id: number
    clienteId: number
    articuloId: number
    estadoId: number
    nombreDocEntregado: number
    fechaEntrega: number
    evidenciaUrl: number
    observaciones: number
    actualizadoEn: number
    _all: number
  }


  export type RequisitoClienteAvgAggregateInputType = {
    id?: true
    clienteId?: true
    articuloId?: true
    estadoId?: true
  }

  export type RequisitoClienteSumAggregateInputType = {
    id?: true
    clienteId?: true
    articuloId?: true
    estadoId?: true
  }

  export type RequisitoClienteMinAggregateInputType = {
    id?: true
    clienteId?: true
    articuloId?: true
    estadoId?: true
    nombreDocEntregado?: true
    fechaEntrega?: true
    evidenciaUrl?: true
    observaciones?: true
    actualizadoEn?: true
  }

  export type RequisitoClienteMaxAggregateInputType = {
    id?: true
    clienteId?: true
    articuloId?: true
    estadoId?: true
    nombreDocEntregado?: true
    fechaEntrega?: true
    evidenciaUrl?: true
    observaciones?: true
    actualizadoEn?: true
  }

  export type RequisitoClienteCountAggregateInputType = {
    id?: true
    clienteId?: true
    articuloId?: true
    estadoId?: true
    nombreDocEntregado?: true
    fechaEntrega?: true
    evidenciaUrl?: true
    observaciones?: true
    actualizadoEn?: true
    _all?: true
  }

  export type RequisitoClienteAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RequisitoCliente to aggregate.
     */
    where?: RequisitoClienteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RequisitoClientes to fetch.
     */
    orderBy?: RequisitoClienteOrderByWithRelationInput | RequisitoClienteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RequisitoClienteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RequisitoClientes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RequisitoClientes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RequisitoClientes
    **/
    _count?: true | RequisitoClienteCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RequisitoClienteAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RequisitoClienteSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RequisitoClienteMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RequisitoClienteMaxAggregateInputType
  }

  export type GetRequisitoClienteAggregateType<T extends RequisitoClienteAggregateArgs> = {
        [P in keyof T & keyof AggregateRequisitoCliente]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRequisitoCliente[P]>
      : GetScalarType<T[P], AggregateRequisitoCliente[P]>
  }




  export type RequisitoClienteGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RequisitoClienteWhereInput
    orderBy?: RequisitoClienteOrderByWithAggregationInput | RequisitoClienteOrderByWithAggregationInput[]
    by: RequisitoClienteScalarFieldEnum[] | RequisitoClienteScalarFieldEnum
    having?: RequisitoClienteScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RequisitoClienteCountAggregateInputType | true
    _avg?: RequisitoClienteAvgAggregateInputType
    _sum?: RequisitoClienteSumAggregateInputType
    _min?: RequisitoClienteMinAggregateInputType
    _max?: RequisitoClienteMaxAggregateInputType
  }

  export type RequisitoClienteGroupByOutputType = {
    id: number
    clienteId: number
    articuloId: number
    estadoId: number | null
    nombreDocEntregado: string | null
    fechaEntrega: Date | null
    evidenciaUrl: string | null
    observaciones: string | null
    actualizadoEn: Date
    _count: RequisitoClienteCountAggregateOutputType | null
    _avg: RequisitoClienteAvgAggregateOutputType | null
    _sum: RequisitoClienteSumAggregateOutputType | null
    _min: RequisitoClienteMinAggregateOutputType | null
    _max: RequisitoClienteMaxAggregateOutputType | null
  }

  type GetRequisitoClienteGroupByPayload<T extends RequisitoClienteGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RequisitoClienteGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RequisitoClienteGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RequisitoClienteGroupByOutputType[P]>
            : GetScalarType<T[P], RequisitoClienteGroupByOutputType[P]>
        }
      >
    >


  export type RequisitoClienteSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    clienteId?: boolean
    articuloId?: boolean
    estadoId?: boolean
    nombreDocEntregado?: boolean
    fechaEntrega?: boolean
    evidenciaUrl?: boolean
    observaciones?: boolean
    actualizadoEn?: boolean
    cliente?: boolean | ClienteDefaultArgs<ExtArgs>
    articulo?: boolean | ArticuloDefaultArgs<ExtArgs>
    estado?: boolean | RequisitoCliente$estadoArgs<ExtArgs>
    bitacora?: boolean | RequisitoCliente$bitacoraArgs<ExtArgs>
    _count?: boolean | RequisitoClienteCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["requisitoCliente"]>

  export type RequisitoClienteSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    clienteId?: boolean
    articuloId?: boolean
    estadoId?: boolean
    nombreDocEntregado?: boolean
    fechaEntrega?: boolean
    evidenciaUrl?: boolean
    observaciones?: boolean
    actualizadoEn?: boolean
    cliente?: boolean | ClienteDefaultArgs<ExtArgs>
    articulo?: boolean | ArticuloDefaultArgs<ExtArgs>
    estado?: boolean | RequisitoCliente$estadoArgs<ExtArgs>
  }, ExtArgs["result"]["requisitoCliente"]>

  export type RequisitoClienteSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    clienteId?: boolean
    articuloId?: boolean
    estadoId?: boolean
    nombreDocEntregado?: boolean
    fechaEntrega?: boolean
    evidenciaUrl?: boolean
    observaciones?: boolean
    actualizadoEn?: boolean
    cliente?: boolean | ClienteDefaultArgs<ExtArgs>
    articulo?: boolean | ArticuloDefaultArgs<ExtArgs>
    estado?: boolean | RequisitoCliente$estadoArgs<ExtArgs>
  }, ExtArgs["result"]["requisitoCliente"]>

  export type RequisitoClienteSelectScalar = {
    id?: boolean
    clienteId?: boolean
    articuloId?: boolean
    estadoId?: boolean
    nombreDocEntregado?: boolean
    fechaEntrega?: boolean
    evidenciaUrl?: boolean
    observaciones?: boolean
    actualizadoEn?: boolean
  }

  export type RequisitoClienteOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "clienteId" | "articuloId" | "estadoId" | "nombreDocEntregado" | "fechaEntrega" | "evidenciaUrl" | "observaciones" | "actualizadoEn", ExtArgs["result"]["requisitoCliente"]>
  export type RequisitoClienteInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    cliente?: boolean | ClienteDefaultArgs<ExtArgs>
    articulo?: boolean | ArticuloDefaultArgs<ExtArgs>
    estado?: boolean | RequisitoCliente$estadoArgs<ExtArgs>
    bitacora?: boolean | RequisitoCliente$bitacoraArgs<ExtArgs>
    _count?: boolean | RequisitoClienteCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type RequisitoClienteIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    cliente?: boolean | ClienteDefaultArgs<ExtArgs>
    articulo?: boolean | ArticuloDefaultArgs<ExtArgs>
    estado?: boolean | RequisitoCliente$estadoArgs<ExtArgs>
  }
  export type RequisitoClienteIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    cliente?: boolean | ClienteDefaultArgs<ExtArgs>
    articulo?: boolean | ArticuloDefaultArgs<ExtArgs>
    estado?: boolean | RequisitoCliente$estadoArgs<ExtArgs>
  }

  export type $RequisitoClientePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RequisitoCliente"
    objects: {
      cliente: Prisma.$ClientePayload<ExtArgs>
      articulo: Prisma.$ArticuloPayload<ExtArgs>
      estado: Prisma.$EstadoPayload<ExtArgs> | null
      bitacora: Prisma.$BitacoraEstadoPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      clienteId: number
      articuloId: number
      estadoId: number | null
      nombreDocEntregado: string | null
      fechaEntrega: Date | null
      evidenciaUrl: string | null
      observaciones: string | null
      actualizadoEn: Date
    }, ExtArgs["result"]["requisitoCliente"]>
    composites: {}
  }

  type RequisitoClienteGetPayload<S extends boolean | null | undefined | RequisitoClienteDefaultArgs> = $Result.GetResult<Prisma.$RequisitoClientePayload, S>

  type RequisitoClienteCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RequisitoClienteFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RequisitoClienteCountAggregateInputType | true
    }

  export interface RequisitoClienteDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RequisitoCliente'], meta: { name: 'RequisitoCliente' } }
    /**
     * Find zero or one RequisitoCliente that matches the filter.
     * @param {RequisitoClienteFindUniqueArgs} args - Arguments to find a RequisitoCliente
     * @example
     * // Get one RequisitoCliente
     * const requisitoCliente = await prisma.requisitoCliente.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RequisitoClienteFindUniqueArgs>(args: SelectSubset<T, RequisitoClienteFindUniqueArgs<ExtArgs>>): Prisma__RequisitoClienteClient<$Result.GetResult<Prisma.$RequisitoClientePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one RequisitoCliente that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RequisitoClienteFindUniqueOrThrowArgs} args - Arguments to find a RequisitoCliente
     * @example
     * // Get one RequisitoCliente
     * const requisitoCliente = await prisma.requisitoCliente.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RequisitoClienteFindUniqueOrThrowArgs>(args: SelectSubset<T, RequisitoClienteFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RequisitoClienteClient<$Result.GetResult<Prisma.$RequisitoClientePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RequisitoCliente that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RequisitoClienteFindFirstArgs} args - Arguments to find a RequisitoCliente
     * @example
     * // Get one RequisitoCliente
     * const requisitoCliente = await prisma.requisitoCliente.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RequisitoClienteFindFirstArgs>(args?: SelectSubset<T, RequisitoClienteFindFirstArgs<ExtArgs>>): Prisma__RequisitoClienteClient<$Result.GetResult<Prisma.$RequisitoClientePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RequisitoCliente that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RequisitoClienteFindFirstOrThrowArgs} args - Arguments to find a RequisitoCliente
     * @example
     * // Get one RequisitoCliente
     * const requisitoCliente = await prisma.requisitoCliente.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RequisitoClienteFindFirstOrThrowArgs>(args?: SelectSubset<T, RequisitoClienteFindFirstOrThrowArgs<ExtArgs>>): Prisma__RequisitoClienteClient<$Result.GetResult<Prisma.$RequisitoClientePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more RequisitoClientes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RequisitoClienteFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RequisitoClientes
     * const requisitoClientes = await prisma.requisitoCliente.findMany()
     * 
     * // Get first 10 RequisitoClientes
     * const requisitoClientes = await prisma.requisitoCliente.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const requisitoClienteWithIdOnly = await prisma.requisitoCliente.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RequisitoClienteFindManyArgs>(args?: SelectSubset<T, RequisitoClienteFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RequisitoClientePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a RequisitoCliente.
     * @param {RequisitoClienteCreateArgs} args - Arguments to create a RequisitoCliente.
     * @example
     * // Create one RequisitoCliente
     * const RequisitoCliente = await prisma.requisitoCliente.create({
     *   data: {
     *     // ... data to create a RequisitoCliente
     *   }
     * })
     * 
     */
    create<T extends RequisitoClienteCreateArgs>(args: SelectSubset<T, RequisitoClienteCreateArgs<ExtArgs>>): Prisma__RequisitoClienteClient<$Result.GetResult<Prisma.$RequisitoClientePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many RequisitoClientes.
     * @param {RequisitoClienteCreateManyArgs} args - Arguments to create many RequisitoClientes.
     * @example
     * // Create many RequisitoClientes
     * const requisitoCliente = await prisma.requisitoCliente.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RequisitoClienteCreateManyArgs>(args?: SelectSubset<T, RequisitoClienteCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many RequisitoClientes and returns the data saved in the database.
     * @param {RequisitoClienteCreateManyAndReturnArgs} args - Arguments to create many RequisitoClientes.
     * @example
     * // Create many RequisitoClientes
     * const requisitoCliente = await prisma.requisitoCliente.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many RequisitoClientes and only return the `id`
     * const requisitoClienteWithIdOnly = await prisma.requisitoCliente.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RequisitoClienteCreateManyAndReturnArgs>(args?: SelectSubset<T, RequisitoClienteCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RequisitoClientePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a RequisitoCliente.
     * @param {RequisitoClienteDeleteArgs} args - Arguments to delete one RequisitoCliente.
     * @example
     * // Delete one RequisitoCliente
     * const RequisitoCliente = await prisma.requisitoCliente.delete({
     *   where: {
     *     // ... filter to delete one RequisitoCliente
     *   }
     * })
     * 
     */
    delete<T extends RequisitoClienteDeleteArgs>(args: SelectSubset<T, RequisitoClienteDeleteArgs<ExtArgs>>): Prisma__RequisitoClienteClient<$Result.GetResult<Prisma.$RequisitoClientePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one RequisitoCliente.
     * @param {RequisitoClienteUpdateArgs} args - Arguments to update one RequisitoCliente.
     * @example
     * // Update one RequisitoCliente
     * const requisitoCliente = await prisma.requisitoCliente.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RequisitoClienteUpdateArgs>(args: SelectSubset<T, RequisitoClienteUpdateArgs<ExtArgs>>): Prisma__RequisitoClienteClient<$Result.GetResult<Prisma.$RequisitoClientePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more RequisitoClientes.
     * @param {RequisitoClienteDeleteManyArgs} args - Arguments to filter RequisitoClientes to delete.
     * @example
     * // Delete a few RequisitoClientes
     * const { count } = await prisma.requisitoCliente.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RequisitoClienteDeleteManyArgs>(args?: SelectSubset<T, RequisitoClienteDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RequisitoClientes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RequisitoClienteUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RequisitoClientes
     * const requisitoCliente = await prisma.requisitoCliente.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RequisitoClienteUpdateManyArgs>(args: SelectSubset<T, RequisitoClienteUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RequisitoClientes and returns the data updated in the database.
     * @param {RequisitoClienteUpdateManyAndReturnArgs} args - Arguments to update many RequisitoClientes.
     * @example
     * // Update many RequisitoClientes
     * const requisitoCliente = await prisma.requisitoCliente.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more RequisitoClientes and only return the `id`
     * const requisitoClienteWithIdOnly = await prisma.requisitoCliente.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends RequisitoClienteUpdateManyAndReturnArgs>(args: SelectSubset<T, RequisitoClienteUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RequisitoClientePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one RequisitoCliente.
     * @param {RequisitoClienteUpsertArgs} args - Arguments to update or create a RequisitoCliente.
     * @example
     * // Update or create a RequisitoCliente
     * const requisitoCliente = await prisma.requisitoCliente.upsert({
     *   create: {
     *     // ... data to create a RequisitoCliente
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RequisitoCliente we want to update
     *   }
     * })
     */
    upsert<T extends RequisitoClienteUpsertArgs>(args: SelectSubset<T, RequisitoClienteUpsertArgs<ExtArgs>>): Prisma__RequisitoClienteClient<$Result.GetResult<Prisma.$RequisitoClientePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of RequisitoClientes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RequisitoClienteCountArgs} args - Arguments to filter RequisitoClientes to count.
     * @example
     * // Count the number of RequisitoClientes
     * const count = await prisma.requisitoCliente.count({
     *   where: {
     *     // ... the filter for the RequisitoClientes we want to count
     *   }
     * })
    **/
    count<T extends RequisitoClienteCountArgs>(
      args?: Subset<T, RequisitoClienteCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RequisitoClienteCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RequisitoCliente.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RequisitoClienteAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RequisitoClienteAggregateArgs>(args: Subset<T, RequisitoClienteAggregateArgs>): Prisma.PrismaPromise<GetRequisitoClienteAggregateType<T>>

    /**
     * Group by RequisitoCliente.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RequisitoClienteGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RequisitoClienteGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RequisitoClienteGroupByArgs['orderBy'] }
        : { orderBy?: RequisitoClienteGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RequisitoClienteGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRequisitoClienteGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RequisitoCliente model
   */
  readonly fields: RequisitoClienteFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RequisitoCliente.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RequisitoClienteClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    cliente<T extends ClienteDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ClienteDefaultArgs<ExtArgs>>): Prisma__ClienteClient<$Result.GetResult<Prisma.$ClientePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    articulo<T extends ArticuloDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ArticuloDefaultArgs<ExtArgs>>): Prisma__ArticuloClient<$Result.GetResult<Prisma.$ArticuloPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    estado<T extends RequisitoCliente$estadoArgs<ExtArgs> = {}>(args?: Subset<T, RequisitoCliente$estadoArgs<ExtArgs>>): Prisma__EstadoClient<$Result.GetResult<Prisma.$EstadoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    bitacora<T extends RequisitoCliente$bitacoraArgs<ExtArgs> = {}>(args?: Subset<T, RequisitoCliente$bitacoraArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BitacoraEstadoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the RequisitoCliente model
   */
  interface RequisitoClienteFieldRefs {
    readonly id: FieldRef<"RequisitoCliente", 'Int'>
    readonly clienteId: FieldRef<"RequisitoCliente", 'Int'>
    readonly articuloId: FieldRef<"RequisitoCliente", 'Int'>
    readonly estadoId: FieldRef<"RequisitoCliente", 'Int'>
    readonly nombreDocEntregado: FieldRef<"RequisitoCliente", 'String'>
    readonly fechaEntrega: FieldRef<"RequisitoCliente", 'DateTime'>
    readonly evidenciaUrl: FieldRef<"RequisitoCliente", 'String'>
    readonly observaciones: FieldRef<"RequisitoCliente", 'String'>
    readonly actualizadoEn: FieldRef<"RequisitoCliente", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * RequisitoCliente findUnique
   */
  export type RequisitoClienteFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RequisitoCliente
     */
    select?: RequisitoClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RequisitoCliente
     */
    omit?: RequisitoClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequisitoClienteInclude<ExtArgs> | null
    /**
     * Filter, which RequisitoCliente to fetch.
     */
    where: RequisitoClienteWhereUniqueInput
  }

  /**
   * RequisitoCliente findUniqueOrThrow
   */
  export type RequisitoClienteFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RequisitoCliente
     */
    select?: RequisitoClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RequisitoCliente
     */
    omit?: RequisitoClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequisitoClienteInclude<ExtArgs> | null
    /**
     * Filter, which RequisitoCliente to fetch.
     */
    where: RequisitoClienteWhereUniqueInput
  }

  /**
   * RequisitoCliente findFirst
   */
  export type RequisitoClienteFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RequisitoCliente
     */
    select?: RequisitoClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RequisitoCliente
     */
    omit?: RequisitoClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequisitoClienteInclude<ExtArgs> | null
    /**
     * Filter, which RequisitoCliente to fetch.
     */
    where?: RequisitoClienteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RequisitoClientes to fetch.
     */
    orderBy?: RequisitoClienteOrderByWithRelationInput | RequisitoClienteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RequisitoClientes.
     */
    cursor?: RequisitoClienteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RequisitoClientes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RequisitoClientes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RequisitoClientes.
     */
    distinct?: RequisitoClienteScalarFieldEnum | RequisitoClienteScalarFieldEnum[]
  }

  /**
   * RequisitoCliente findFirstOrThrow
   */
  export type RequisitoClienteFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RequisitoCliente
     */
    select?: RequisitoClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RequisitoCliente
     */
    omit?: RequisitoClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequisitoClienteInclude<ExtArgs> | null
    /**
     * Filter, which RequisitoCliente to fetch.
     */
    where?: RequisitoClienteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RequisitoClientes to fetch.
     */
    orderBy?: RequisitoClienteOrderByWithRelationInput | RequisitoClienteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RequisitoClientes.
     */
    cursor?: RequisitoClienteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RequisitoClientes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RequisitoClientes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RequisitoClientes.
     */
    distinct?: RequisitoClienteScalarFieldEnum | RequisitoClienteScalarFieldEnum[]
  }

  /**
   * RequisitoCliente findMany
   */
  export type RequisitoClienteFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RequisitoCliente
     */
    select?: RequisitoClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RequisitoCliente
     */
    omit?: RequisitoClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequisitoClienteInclude<ExtArgs> | null
    /**
     * Filter, which RequisitoClientes to fetch.
     */
    where?: RequisitoClienteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RequisitoClientes to fetch.
     */
    orderBy?: RequisitoClienteOrderByWithRelationInput | RequisitoClienteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RequisitoClientes.
     */
    cursor?: RequisitoClienteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RequisitoClientes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RequisitoClientes.
     */
    skip?: number
    distinct?: RequisitoClienteScalarFieldEnum | RequisitoClienteScalarFieldEnum[]
  }

  /**
   * RequisitoCliente create
   */
  export type RequisitoClienteCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RequisitoCliente
     */
    select?: RequisitoClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RequisitoCliente
     */
    omit?: RequisitoClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequisitoClienteInclude<ExtArgs> | null
    /**
     * The data needed to create a RequisitoCliente.
     */
    data: XOR<RequisitoClienteCreateInput, RequisitoClienteUncheckedCreateInput>
  }

  /**
   * RequisitoCliente createMany
   */
  export type RequisitoClienteCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RequisitoClientes.
     */
    data: RequisitoClienteCreateManyInput | RequisitoClienteCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RequisitoCliente createManyAndReturn
   */
  export type RequisitoClienteCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RequisitoCliente
     */
    select?: RequisitoClienteSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RequisitoCliente
     */
    omit?: RequisitoClienteOmit<ExtArgs> | null
    /**
     * The data used to create many RequisitoClientes.
     */
    data: RequisitoClienteCreateManyInput | RequisitoClienteCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequisitoClienteIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * RequisitoCliente update
   */
  export type RequisitoClienteUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RequisitoCliente
     */
    select?: RequisitoClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RequisitoCliente
     */
    omit?: RequisitoClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequisitoClienteInclude<ExtArgs> | null
    /**
     * The data needed to update a RequisitoCliente.
     */
    data: XOR<RequisitoClienteUpdateInput, RequisitoClienteUncheckedUpdateInput>
    /**
     * Choose, which RequisitoCliente to update.
     */
    where: RequisitoClienteWhereUniqueInput
  }

  /**
   * RequisitoCliente updateMany
   */
  export type RequisitoClienteUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RequisitoClientes.
     */
    data: XOR<RequisitoClienteUpdateManyMutationInput, RequisitoClienteUncheckedUpdateManyInput>
    /**
     * Filter which RequisitoClientes to update
     */
    where?: RequisitoClienteWhereInput
    /**
     * Limit how many RequisitoClientes to update.
     */
    limit?: number
  }

  /**
   * RequisitoCliente updateManyAndReturn
   */
  export type RequisitoClienteUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RequisitoCliente
     */
    select?: RequisitoClienteSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RequisitoCliente
     */
    omit?: RequisitoClienteOmit<ExtArgs> | null
    /**
     * The data used to update RequisitoClientes.
     */
    data: XOR<RequisitoClienteUpdateManyMutationInput, RequisitoClienteUncheckedUpdateManyInput>
    /**
     * Filter which RequisitoClientes to update
     */
    where?: RequisitoClienteWhereInput
    /**
     * Limit how many RequisitoClientes to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequisitoClienteIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * RequisitoCliente upsert
   */
  export type RequisitoClienteUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RequisitoCliente
     */
    select?: RequisitoClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RequisitoCliente
     */
    omit?: RequisitoClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequisitoClienteInclude<ExtArgs> | null
    /**
     * The filter to search for the RequisitoCliente to update in case it exists.
     */
    where: RequisitoClienteWhereUniqueInput
    /**
     * In case the RequisitoCliente found by the `where` argument doesn't exist, create a new RequisitoCliente with this data.
     */
    create: XOR<RequisitoClienteCreateInput, RequisitoClienteUncheckedCreateInput>
    /**
     * In case the RequisitoCliente was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RequisitoClienteUpdateInput, RequisitoClienteUncheckedUpdateInput>
  }

  /**
   * RequisitoCliente delete
   */
  export type RequisitoClienteDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RequisitoCliente
     */
    select?: RequisitoClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RequisitoCliente
     */
    omit?: RequisitoClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequisitoClienteInclude<ExtArgs> | null
    /**
     * Filter which RequisitoCliente to delete.
     */
    where: RequisitoClienteWhereUniqueInput
  }

  /**
   * RequisitoCliente deleteMany
   */
  export type RequisitoClienteDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RequisitoClientes to delete
     */
    where?: RequisitoClienteWhereInput
    /**
     * Limit how many RequisitoClientes to delete.
     */
    limit?: number
  }

  /**
   * RequisitoCliente.estado
   */
  export type RequisitoCliente$estadoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Estado
     */
    select?: EstadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Estado
     */
    omit?: EstadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EstadoInclude<ExtArgs> | null
    where?: EstadoWhereInput
  }

  /**
   * RequisitoCliente.bitacora
   */
  export type RequisitoCliente$bitacoraArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BitacoraEstado
     */
    select?: BitacoraEstadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BitacoraEstado
     */
    omit?: BitacoraEstadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BitacoraEstadoInclude<ExtArgs> | null
    where?: BitacoraEstadoWhereInput
    orderBy?: BitacoraEstadoOrderByWithRelationInput | BitacoraEstadoOrderByWithRelationInput[]
    cursor?: BitacoraEstadoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BitacoraEstadoScalarFieldEnum | BitacoraEstadoScalarFieldEnum[]
  }

  /**
   * RequisitoCliente without action
   */
  export type RequisitoClienteDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RequisitoCliente
     */
    select?: RequisitoClienteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RequisitoCliente
     */
    omit?: RequisitoClienteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RequisitoClienteInclude<ExtArgs> | null
  }


  /**
   * Model BitacoraEstado
   */

  export type AggregateBitacoraEstado = {
    _count: BitacoraEstadoCountAggregateOutputType | null
    _avg: BitacoraEstadoAvgAggregateOutputType | null
    _sum: BitacoraEstadoSumAggregateOutputType | null
    _min: BitacoraEstadoMinAggregateOutputType | null
    _max: BitacoraEstadoMaxAggregateOutputType | null
  }

  export type BitacoraEstadoAvgAggregateOutputType = {
    id: number | null
    reqClienteId: number | null
    estadoAnterior: number | null
    estadoNuevo: number | null
    usuarioId: number | null
  }

  export type BitacoraEstadoSumAggregateOutputType = {
    id: number | null
    reqClienteId: number | null
    estadoAnterior: number | null
    estadoNuevo: number | null
    usuarioId: number | null
  }

  export type BitacoraEstadoMinAggregateOutputType = {
    id: number | null
    reqClienteId: number | null
    estadoAnterior: number | null
    estadoNuevo: number | null
    usuarioId: number | null
    creadoEn: Date | null
  }

  export type BitacoraEstadoMaxAggregateOutputType = {
    id: number | null
    reqClienteId: number | null
    estadoAnterior: number | null
    estadoNuevo: number | null
    usuarioId: number | null
    creadoEn: Date | null
  }

  export type BitacoraEstadoCountAggregateOutputType = {
    id: number
    reqClienteId: number
    estadoAnterior: number
    estadoNuevo: number
    usuarioId: number
    creadoEn: number
    _all: number
  }


  export type BitacoraEstadoAvgAggregateInputType = {
    id?: true
    reqClienteId?: true
    estadoAnterior?: true
    estadoNuevo?: true
    usuarioId?: true
  }

  export type BitacoraEstadoSumAggregateInputType = {
    id?: true
    reqClienteId?: true
    estadoAnterior?: true
    estadoNuevo?: true
    usuarioId?: true
  }

  export type BitacoraEstadoMinAggregateInputType = {
    id?: true
    reqClienteId?: true
    estadoAnterior?: true
    estadoNuevo?: true
    usuarioId?: true
    creadoEn?: true
  }

  export type BitacoraEstadoMaxAggregateInputType = {
    id?: true
    reqClienteId?: true
    estadoAnterior?: true
    estadoNuevo?: true
    usuarioId?: true
    creadoEn?: true
  }

  export type BitacoraEstadoCountAggregateInputType = {
    id?: true
    reqClienteId?: true
    estadoAnterior?: true
    estadoNuevo?: true
    usuarioId?: true
    creadoEn?: true
    _all?: true
  }

  export type BitacoraEstadoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BitacoraEstado to aggregate.
     */
    where?: BitacoraEstadoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BitacoraEstados to fetch.
     */
    orderBy?: BitacoraEstadoOrderByWithRelationInput | BitacoraEstadoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BitacoraEstadoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BitacoraEstados from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BitacoraEstados.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned BitacoraEstados
    **/
    _count?: true | BitacoraEstadoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BitacoraEstadoAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BitacoraEstadoSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BitacoraEstadoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BitacoraEstadoMaxAggregateInputType
  }

  export type GetBitacoraEstadoAggregateType<T extends BitacoraEstadoAggregateArgs> = {
        [P in keyof T & keyof AggregateBitacoraEstado]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBitacoraEstado[P]>
      : GetScalarType<T[P], AggregateBitacoraEstado[P]>
  }




  export type BitacoraEstadoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BitacoraEstadoWhereInput
    orderBy?: BitacoraEstadoOrderByWithAggregationInput | BitacoraEstadoOrderByWithAggregationInput[]
    by: BitacoraEstadoScalarFieldEnum[] | BitacoraEstadoScalarFieldEnum
    having?: BitacoraEstadoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BitacoraEstadoCountAggregateInputType | true
    _avg?: BitacoraEstadoAvgAggregateInputType
    _sum?: BitacoraEstadoSumAggregateInputType
    _min?: BitacoraEstadoMinAggregateInputType
    _max?: BitacoraEstadoMaxAggregateInputType
  }

  export type BitacoraEstadoGroupByOutputType = {
    id: number
    reqClienteId: number
    estadoAnterior: number | null
    estadoNuevo: number
    usuarioId: number
    creadoEn: Date
    _count: BitacoraEstadoCountAggregateOutputType | null
    _avg: BitacoraEstadoAvgAggregateOutputType | null
    _sum: BitacoraEstadoSumAggregateOutputType | null
    _min: BitacoraEstadoMinAggregateOutputType | null
    _max: BitacoraEstadoMaxAggregateOutputType | null
  }

  type GetBitacoraEstadoGroupByPayload<T extends BitacoraEstadoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BitacoraEstadoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BitacoraEstadoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BitacoraEstadoGroupByOutputType[P]>
            : GetScalarType<T[P], BitacoraEstadoGroupByOutputType[P]>
        }
      >
    >


  export type BitacoraEstadoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    reqClienteId?: boolean
    estadoAnterior?: boolean
    estadoNuevo?: boolean
    usuarioId?: boolean
    creadoEn?: boolean
    requisito?: boolean | RequisitoClienteDefaultArgs<ExtArgs>
    anterior?: boolean | BitacoraEstado$anteriorArgs<ExtArgs>
    nuevo?: boolean | EstadoDefaultArgs<ExtArgs>
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["bitacoraEstado"]>

  export type BitacoraEstadoSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    reqClienteId?: boolean
    estadoAnterior?: boolean
    estadoNuevo?: boolean
    usuarioId?: boolean
    creadoEn?: boolean
    requisito?: boolean | RequisitoClienteDefaultArgs<ExtArgs>
    anterior?: boolean | BitacoraEstado$anteriorArgs<ExtArgs>
    nuevo?: boolean | EstadoDefaultArgs<ExtArgs>
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["bitacoraEstado"]>

  export type BitacoraEstadoSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    reqClienteId?: boolean
    estadoAnterior?: boolean
    estadoNuevo?: boolean
    usuarioId?: boolean
    creadoEn?: boolean
    requisito?: boolean | RequisitoClienteDefaultArgs<ExtArgs>
    anterior?: boolean | BitacoraEstado$anteriorArgs<ExtArgs>
    nuevo?: boolean | EstadoDefaultArgs<ExtArgs>
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["bitacoraEstado"]>

  export type BitacoraEstadoSelectScalar = {
    id?: boolean
    reqClienteId?: boolean
    estadoAnterior?: boolean
    estadoNuevo?: boolean
    usuarioId?: boolean
    creadoEn?: boolean
  }

  export type BitacoraEstadoOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "reqClienteId" | "estadoAnterior" | "estadoNuevo" | "usuarioId" | "creadoEn", ExtArgs["result"]["bitacoraEstado"]>
  export type BitacoraEstadoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    requisito?: boolean | RequisitoClienteDefaultArgs<ExtArgs>
    anterior?: boolean | BitacoraEstado$anteriorArgs<ExtArgs>
    nuevo?: boolean | EstadoDefaultArgs<ExtArgs>
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
  }
  export type BitacoraEstadoIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    requisito?: boolean | RequisitoClienteDefaultArgs<ExtArgs>
    anterior?: boolean | BitacoraEstado$anteriorArgs<ExtArgs>
    nuevo?: boolean | EstadoDefaultArgs<ExtArgs>
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
  }
  export type BitacoraEstadoIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    requisito?: boolean | RequisitoClienteDefaultArgs<ExtArgs>
    anterior?: boolean | BitacoraEstado$anteriorArgs<ExtArgs>
    nuevo?: boolean | EstadoDefaultArgs<ExtArgs>
    usuario?: boolean | UsuarioDefaultArgs<ExtArgs>
  }

  export type $BitacoraEstadoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "BitacoraEstado"
    objects: {
      requisito: Prisma.$RequisitoClientePayload<ExtArgs>
      anterior: Prisma.$EstadoPayload<ExtArgs> | null
      nuevo: Prisma.$EstadoPayload<ExtArgs>
      usuario: Prisma.$UsuarioPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      reqClienteId: number
      estadoAnterior: number | null
      estadoNuevo: number
      usuarioId: number
      creadoEn: Date
    }, ExtArgs["result"]["bitacoraEstado"]>
    composites: {}
  }

  type BitacoraEstadoGetPayload<S extends boolean | null | undefined | BitacoraEstadoDefaultArgs> = $Result.GetResult<Prisma.$BitacoraEstadoPayload, S>

  type BitacoraEstadoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<BitacoraEstadoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BitacoraEstadoCountAggregateInputType | true
    }

  export interface BitacoraEstadoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['BitacoraEstado'], meta: { name: 'BitacoraEstado' } }
    /**
     * Find zero or one BitacoraEstado that matches the filter.
     * @param {BitacoraEstadoFindUniqueArgs} args - Arguments to find a BitacoraEstado
     * @example
     * // Get one BitacoraEstado
     * const bitacoraEstado = await prisma.bitacoraEstado.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BitacoraEstadoFindUniqueArgs>(args: SelectSubset<T, BitacoraEstadoFindUniqueArgs<ExtArgs>>): Prisma__BitacoraEstadoClient<$Result.GetResult<Prisma.$BitacoraEstadoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one BitacoraEstado that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {BitacoraEstadoFindUniqueOrThrowArgs} args - Arguments to find a BitacoraEstado
     * @example
     * // Get one BitacoraEstado
     * const bitacoraEstado = await prisma.bitacoraEstado.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BitacoraEstadoFindUniqueOrThrowArgs>(args: SelectSubset<T, BitacoraEstadoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BitacoraEstadoClient<$Result.GetResult<Prisma.$BitacoraEstadoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BitacoraEstado that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BitacoraEstadoFindFirstArgs} args - Arguments to find a BitacoraEstado
     * @example
     * // Get one BitacoraEstado
     * const bitacoraEstado = await prisma.bitacoraEstado.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BitacoraEstadoFindFirstArgs>(args?: SelectSubset<T, BitacoraEstadoFindFirstArgs<ExtArgs>>): Prisma__BitacoraEstadoClient<$Result.GetResult<Prisma.$BitacoraEstadoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BitacoraEstado that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BitacoraEstadoFindFirstOrThrowArgs} args - Arguments to find a BitacoraEstado
     * @example
     * // Get one BitacoraEstado
     * const bitacoraEstado = await prisma.bitacoraEstado.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BitacoraEstadoFindFirstOrThrowArgs>(args?: SelectSubset<T, BitacoraEstadoFindFirstOrThrowArgs<ExtArgs>>): Prisma__BitacoraEstadoClient<$Result.GetResult<Prisma.$BitacoraEstadoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more BitacoraEstados that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BitacoraEstadoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all BitacoraEstados
     * const bitacoraEstados = await prisma.bitacoraEstado.findMany()
     * 
     * // Get first 10 BitacoraEstados
     * const bitacoraEstados = await prisma.bitacoraEstado.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const bitacoraEstadoWithIdOnly = await prisma.bitacoraEstado.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BitacoraEstadoFindManyArgs>(args?: SelectSubset<T, BitacoraEstadoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BitacoraEstadoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a BitacoraEstado.
     * @param {BitacoraEstadoCreateArgs} args - Arguments to create a BitacoraEstado.
     * @example
     * // Create one BitacoraEstado
     * const BitacoraEstado = await prisma.bitacoraEstado.create({
     *   data: {
     *     // ... data to create a BitacoraEstado
     *   }
     * })
     * 
     */
    create<T extends BitacoraEstadoCreateArgs>(args: SelectSubset<T, BitacoraEstadoCreateArgs<ExtArgs>>): Prisma__BitacoraEstadoClient<$Result.GetResult<Prisma.$BitacoraEstadoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many BitacoraEstados.
     * @param {BitacoraEstadoCreateManyArgs} args - Arguments to create many BitacoraEstados.
     * @example
     * // Create many BitacoraEstados
     * const bitacoraEstado = await prisma.bitacoraEstado.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BitacoraEstadoCreateManyArgs>(args?: SelectSubset<T, BitacoraEstadoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many BitacoraEstados and returns the data saved in the database.
     * @param {BitacoraEstadoCreateManyAndReturnArgs} args - Arguments to create many BitacoraEstados.
     * @example
     * // Create many BitacoraEstados
     * const bitacoraEstado = await prisma.bitacoraEstado.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many BitacoraEstados and only return the `id`
     * const bitacoraEstadoWithIdOnly = await prisma.bitacoraEstado.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BitacoraEstadoCreateManyAndReturnArgs>(args?: SelectSubset<T, BitacoraEstadoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BitacoraEstadoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a BitacoraEstado.
     * @param {BitacoraEstadoDeleteArgs} args - Arguments to delete one BitacoraEstado.
     * @example
     * // Delete one BitacoraEstado
     * const BitacoraEstado = await prisma.bitacoraEstado.delete({
     *   where: {
     *     // ... filter to delete one BitacoraEstado
     *   }
     * })
     * 
     */
    delete<T extends BitacoraEstadoDeleteArgs>(args: SelectSubset<T, BitacoraEstadoDeleteArgs<ExtArgs>>): Prisma__BitacoraEstadoClient<$Result.GetResult<Prisma.$BitacoraEstadoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one BitacoraEstado.
     * @param {BitacoraEstadoUpdateArgs} args - Arguments to update one BitacoraEstado.
     * @example
     * // Update one BitacoraEstado
     * const bitacoraEstado = await prisma.bitacoraEstado.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BitacoraEstadoUpdateArgs>(args: SelectSubset<T, BitacoraEstadoUpdateArgs<ExtArgs>>): Prisma__BitacoraEstadoClient<$Result.GetResult<Prisma.$BitacoraEstadoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more BitacoraEstados.
     * @param {BitacoraEstadoDeleteManyArgs} args - Arguments to filter BitacoraEstados to delete.
     * @example
     * // Delete a few BitacoraEstados
     * const { count } = await prisma.bitacoraEstado.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BitacoraEstadoDeleteManyArgs>(args?: SelectSubset<T, BitacoraEstadoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BitacoraEstados.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BitacoraEstadoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many BitacoraEstados
     * const bitacoraEstado = await prisma.bitacoraEstado.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BitacoraEstadoUpdateManyArgs>(args: SelectSubset<T, BitacoraEstadoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BitacoraEstados and returns the data updated in the database.
     * @param {BitacoraEstadoUpdateManyAndReturnArgs} args - Arguments to update many BitacoraEstados.
     * @example
     * // Update many BitacoraEstados
     * const bitacoraEstado = await prisma.bitacoraEstado.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more BitacoraEstados and only return the `id`
     * const bitacoraEstadoWithIdOnly = await prisma.bitacoraEstado.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends BitacoraEstadoUpdateManyAndReturnArgs>(args: SelectSubset<T, BitacoraEstadoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BitacoraEstadoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one BitacoraEstado.
     * @param {BitacoraEstadoUpsertArgs} args - Arguments to update or create a BitacoraEstado.
     * @example
     * // Update or create a BitacoraEstado
     * const bitacoraEstado = await prisma.bitacoraEstado.upsert({
     *   create: {
     *     // ... data to create a BitacoraEstado
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the BitacoraEstado we want to update
     *   }
     * })
     */
    upsert<T extends BitacoraEstadoUpsertArgs>(args: SelectSubset<T, BitacoraEstadoUpsertArgs<ExtArgs>>): Prisma__BitacoraEstadoClient<$Result.GetResult<Prisma.$BitacoraEstadoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of BitacoraEstados.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BitacoraEstadoCountArgs} args - Arguments to filter BitacoraEstados to count.
     * @example
     * // Count the number of BitacoraEstados
     * const count = await prisma.bitacoraEstado.count({
     *   where: {
     *     // ... the filter for the BitacoraEstados we want to count
     *   }
     * })
    **/
    count<T extends BitacoraEstadoCountArgs>(
      args?: Subset<T, BitacoraEstadoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BitacoraEstadoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a BitacoraEstado.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BitacoraEstadoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends BitacoraEstadoAggregateArgs>(args: Subset<T, BitacoraEstadoAggregateArgs>): Prisma.PrismaPromise<GetBitacoraEstadoAggregateType<T>>

    /**
     * Group by BitacoraEstado.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BitacoraEstadoGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends BitacoraEstadoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BitacoraEstadoGroupByArgs['orderBy'] }
        : { orderBy?: BitacoraEstadoGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, BitacoraEstadoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBitacoraEstadoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the BitacoraEstado model
   */
  readonly fields: BitacoraEstadoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for BitacoraEstado.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BitacoraEstadoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    requisito<T extends RequisitoClienteDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RequisitoClienteDefaultArgs<ExtArgs>>): Prisma__RequisitoClienteClient<$Result.GetResult<Prisma.$RequisitoClientePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    anterior<T extends BitacoraEstado$anteriorArgs<ExtArgs> = {}>(args?: Subset<T, BitacoraEstado$anteriorArgs<ExtArgs>>): Prisma__EstadoClient<$Result.GetResult<Prisma.$EstadoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    nuevo<T extends EstadoDefaultArgs<ExtArgs> = {}>(args?: Subset<T, EstadoDefaultArgs<ExtArgs>>): Prisma__EstadoClient<$Result.GetResult<Prisma.$EstadoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    usuario<T extends UsuarioDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UsuarioDefaultArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the BitacoraEstado model
   */
  interface BitacoraEstadoFieldRefs {
    readonly id: FieldRef<"BitacoraEstado", 'Int'>
    readonly reqClienteId: FieldRef<"BitacoraEstado", 'Int'>
    readonly estadoAnterior: FieldRef<"BitacoraEstado", 'Int'>
    readonly estadoNuevo: FieldRef<"BitacoraEstado", 'Int'>
    readonly usuarioId: FieldRef<"BitacoraEstado", 'Int'>
    readonly creadoEn: FieldRef<"BitacoraEstado", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * BitacoraEstado findUnique
   */
  export type BitacoraEstadoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BitacoraEstado
     */
    select?: BitacoraEstadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BitacoraEstado
     */
    omit?: BitacoraEstadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BitacoraEstadoInclude<ExtArgs> | null
    /**
     * Filter, which BitacoraEstado to fetch.
     */
    where: BitacoraEstadoWhereUniqueInput
  }

  /**
   * BitacoraEstado findUniqueOrThrow
   */
  export type BitacoraEstadoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BitacoraEstado
     */
    select?: BitacoraEstadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BitacoraEstado
     */
    omit?: BitacoraEstadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BitacoraEstadoInclude<ExtArgs> | null
    /**
     * Filter, which BitacoraEstado to fetch.
     */
    where: BitacoraEstadoWhereUniqueInput
  }

  /**
   * BitacoraEstado findFirst
   */
  export type BitacoraEstadoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BitacoraEstado
     */
    select?: BitacoraEstadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BitacoraEstado
     */
    omit?: BitacoraEstadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BitacoraEstadoInclude<ExtArgs> | null
    /**
     * Filter, which BitacoraEstado to fetch.
     */
    where?: BitacoraEstadoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BitacoraEstados to fetch.
     */
    orderBy?: BitacoraEstadoOrderByWithRelationInput | BitacoraEstadoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BitacoraEstados.
     */
    cursor?: BitacoraEstadoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BitacoraEstados from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BitacoraEstados.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BitacoraEstados.
     */
    distinct?: BitacoraEstadoScalarFieldEnum | BitacoraEstadoScalarFieldEnum[]
  }

  /**
   * BitacoraEstado findFirstOrThrow
   */
  export type BitacoraEstadoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BitacoraEstado
     */
    select?: BitacoraEstadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BitacoraEstado
     */
    omit?: BitacoraEstadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BitacoraEstadoInclude<ExtArgs> | null
    /**
     * Filter, which BitacoraEstado to fetch.
     */
    where?: BitacoraEstadoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BitacoraEstados to fetch.
     */
    orderBy?: BitacoraEstadoOrderByWithRelationInput | BitacoraEstadoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BitacoraEstados.
     */
    cursor?: BitacoraEstadoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BitacoraEstados from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BitacoraEstados.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BitacoraEstados.
     */
    distinct?: BitacoraEstadoScalarFieldEnum | BitacoraEstadoScalarFieldEnum[]
  }

  /**
   * BitacoraEstado findMany
   */
  export type BitacoraEstadoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BitacoraEstado
     */
    select?: BitacoraEstadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BitacoraEstado
     */
    omit?: BitacoraEstadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BitacoraEstadoInclude<ExtArgs> | null
    /**
     * Filter, which BitacoraEstados to fetch.
     */
    where?: BitacoraEstadoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BitacoraEstados to fetch.
     */
    orderBy?: BitacoraEstadoOrderByWithRelationInput | BitacoraEstadoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing BitacoraEstados.
     */
    cursor?: BitacoraEstadoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BitacoraEstados from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BitacoraEstados.
     */
    skip?: number
    distinct?: BitacoraEstadoScalarFieldEnum | BitacoraEstadoScalarFieldEnum[]
  }

  /**
   * BitacoraEstado create
   */
  export type BitacoraEstadoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BitacoraEstado
     */
    select?: BitacoraEstadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BitacoraEstado
     */
    omit?: BitacoraEstadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BitacoraEstadoInclude<ExtArgs> | null
    /**
     * The data needed to create a BitacoraEstado.
     */
    data: XOR<BitacoraEstadoCreateInput, BitacoraEstadoUncheckedCreateInput>
  }

  /**
   * BitacoraEstado createMany
   */
  export type BitacoraEstadoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many BitacoraEstados.
     */
    data: BitacoraEstadoCreateManyInput | BitacoraEstadoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * BitacoraEstado createManyAndReturn
   */
  export type BitacoraEstadoCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BitacoraEstado
     */
    select?: BitacoraEstadoSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BitacoraEstado
     */
    omit?: BitacoraEstadoOmit<ExtArgs> | null
    /**
     * The data used to create many BitacoraEstados.
     */
    data: BitacoraEstadoCreateManyInput | BitacoraEstadoCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BitacoraEstadoIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * BitacoraEstado update
   */
  export type BitacoraEstadoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BitacoraEstado
     */
    select?: BitacoraEstadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BitacoraEstado
     */
    omit?: BitacoraEstadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BitacoraEstadoInclude<ExtArgs> | null
    /**
     * The data needed to update a BitacoraEstado.
     */
    data: XOR<BitacoraEstadoUpdateInput, BitacoraEstadoUncheckedUpdateInput>
    /**
     * Choose, which BitacoraEstado to update.
     */
    where: BitacoraEstadoWhereUniqueInput
  }

  /**
   * BitacoraEstado updateMany
   */
  export type BitacoraEstadoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update BitacoraEstados.
     */
    data: XOR<BitacoraEstadoUpdateManyMutationInput, BitacoraEstadoUncheckedUpdateManyInput>
    /**
     * Filter which BitacoraEstados to update
     */
    where?: BitacoraEstadoWhereInput
    /**
     * Limit how many BitacoraEstados to update.
     */
    limit?: number
  }

  /**
   * BitacoraEstado updateManyAndReturn
   */
  export type BitacoraEstadoUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BitacoraEstado
     */
    select?: BitacoraEstadoSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BitacoraEstado
     */
    omit?: BitacoraEstadoOmit<ExtArgs> | null
    /**
     * The data used to update BitacoraEstados.
     */
    data: XOR<BitacoraEstadoUpdateManyMutationInput, BitacoraEstadoUncheckedUpdateManyInput>
    /**
     * Filter which BitacoraEstados to update
     */
    where?: BitacoraEstadoWhereInput
    /**
     * Limit how many BitacoraEstados to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BitacoraEstadoIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * BitacoraEstado upsert
   */
  export type BitacoraEstadoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BitacoraEstado
     */
    select?: BitacoraEstadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BitacoraEstado
     */
    omit?: BitacoraEstadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BitacoraEstadoInclude<ExtArgs> | null
    /**
     * The filter to search for the BitacoraEstado to update in case it exists.
     */
    where: BitacoraEstadoWhereUniqueInput
    /**
     * In case the BitacoraEstado found by the `where` argument doesn't exist, create a new BitacoraEstado with this data.
     */
    create: XOR<BitacoraEstadoCreateInput, BitacoraEstadoUncheckedCreateInput>
    /**
     * In case the BitacoraEstado was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BitacoraEstadoUpdateInput, BitacoraEstadoUncheckedUpdateInput>
  }

  /**
   * BitacoraEstado delete
   */
  export type BitacoraEstadoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BitacoraEstado
     */
    select?: BitacoraEstadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BitacoraEstado
     */
    omit?: BitacoraEstadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BitacoraEstadoInclude<ExtArgs> | null
    /**
     * Filter which BitacoraEstado to delete.
     */
    where: BitacoraEstadoWhereUniqueInput
  }

  /**
   * BitacoraEstado deleteMany
   */
  export type BitacoraEstadoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BitacoraEstados to delete
     */
    where?: BitacoraEstadoWhereInput
    /**
     * Limit how many BitacoraEstados to delete.
     */
    limit?: number
  }

  /**
   * BitacoraEstado.anterior
   */
  export type BitacoraEstado$anteriorArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Estado
     */
    select?: EstadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Estado
     */
    omit?: EstadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EstadoInclude<ExtArgs> | null
    where?: EstadoWhereInput
  }

  /**
   * BitacoraEstado without action
   */
  export type BitacoraEstadoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BitacoraEstado
     */
    select?: BitacoraEstadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BitacoraEstado
     */
    omit?: BitacoraEstadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BitacoraEstadoInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const RolScalarFieldEnum: {
    id: 'id',
    nombre: 'nombre',
    descripcion: 'descripcion'
  };

  export type RolScalarFieldEnum = (typeof RolScalarFieldEnum)[keyof typeof RolScalarFieldEnum]


  export const UsuarioScalarFieldEnum: {
    id: 'id',
    nombre: 'nombre',
    email: 'email',
    passwordHash: 'passwordHash',
    rolId: 'rolId',
    creadoEn: 'creadoEn'
  };

  export type UsuarioScalarFieldEnum = (typeof UsuarioScalarFieldEnum)[keyof typeof UsuarioScalarFieldEnum]


  export const RefreshTokenScalarFieldEnum: {
    id: 'id',
    usuarioId: 'usuarioId',
    tokenHash: 'tokenHash',
    caducaEn: 'caducaEn'
  };

  export type RefreshTokenScalarFieldEnum = (typeof RefreshTokenScalarFieldEnum)[keyof typeof RefreshTokenScalarFieldEnum]


  export const ClienteScalarFieldEnum: {
    id: 'id',
    nombre: 'nombre',
    nit: 'nit',
    direccion: 'direccion',
    contactoNombre: 'contactoNombre',
    contactoEmail: 'contactoEmail',
    contactoTel: 'contactoTel',
    creadoEn: 'creadoEn'
  };

  export type ClienteScalarFieldEnum = (typeof ClienteScalarFieldEnum)[keyof typeof ClienteScalarFieldEnum]


  export const UsuarioClienteScalarFieldEnum: {
    usuarioId: 'usuarioId',
    clienteId: 'clienteId'
  };

  export type UsuarioClienteScalarFieldEnum = (typeof UsuarioClienteScalarFieldEnum)[keyof typeof UsuarioClienteScalarFieldEnum]


  export const TipoRequisitoScalarFieldEnum: {
    id: 'id',
    nombre: 'nombre',
    descripcion: 'descripcion'
  };

  export type TipoRequisitoScalarFieldEnum = (typeof TipoRequisitoScalarFieldEnum)[keyof typeof TipoRequisitoScalarFieldEnum]


  export const NormaScalarFieldEnum: {
    id: 'id',
    codigo: 'codigo',
    titulo: 'titulo',
    tipoId: 'tipoId',
    descripcion: 'descripcion',
    fechaPublicacion: 'fechaPublicacion',
    urlOficial: 'urlOficial'
  };

  export type NormaScalarFieldEnum = (typeof NormaScalarFieldEnum)[keyof typeof NormaScalarFieldEnum]


  export const ArticuloScalarFieldEnum: {
    id: 'id',
    normaId: 'normaId',
    numero: 'numero',
    titulo: 'titulo',
    texto: 'texto'
  };

  export type ArticuloScalarFieldEnum = (typeof ArticuloScalarFieldEnum)[keyof typeof ArticuloScalarFieldEnum]


  export const EstadoScalarFieldEnum: {
    id: 'id',
    nombre: 'nombre',
    colorHex: 'colorHex',
    orden: 'orden'
  };

  export type EstadoScalarFieldEnum = (typeof EstadoScalarFieldEnum)[keyof typeof EstadoScalarFieldEnum]


  export const RequisitoClienteScalarFieldEnum: {
    id: 'id',
    clienteId: 'clienteId',
    articuloId: 'articuloId',
    estadoId: 'estadoId',
    nombreDocEntregado: 'nombreDocEntregado',
    fechaEntrega: 'fechaEntrega',
    evidenciaUrl: 'evidenciaUrl',
    observaciones: 'observaciones',
    actualizadoEn: 'actualizadoEn'
  };

  export type RequisitoClienteScalarFieldEnum = (typeof RequisitoClienteScalarFieldEnum)[keyof typeof RequisitoClienteScalarFieldEnum]


  export const BitacoraEstadoScalarFieldEnum: {
    id: 'id',
    reqClienteId: 'reqClienteId',
    estadoAnterior: 'estadoAnterior',
    estadoNuevo: 'estadoNuevo',
    usuarioId: 'usuarioId',
    creadoEn: 'creadoEn'
  };

  export type BitacoraEstadoScalarFieldEnum = (typeof BitacoraEstadoScalarFieldEnum)[keyof typeof BitacoraEstadoScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type RolWhereInput = {
    AND?: RolWhereInput | RolWhereInput[]
    OR?: RolWhereInput[]
    NOT?: RolWhereInput | RolWhereInput[]
    id?: IntFilter<"Rol"> | number
    nombre?: StringFilter<"Rol"> | string
    descripcion?: StringNullableFilter<"Rol"> | string | null
    usuarios?: UsuarioListRelationFilter
  }

  export type RolOrderByWithRelationInput = {
    id?: SortOrder
    nombre?: SortOrder
    descripcion?: SortOrderInput | SortOrder
    usuarios?: UsuarioOrderByRelationAggregateInput
  }

  export type RolWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    nombre?: string
    AND?: RolWhereInput | RolWhereInput[]
    OR?: RolWhereInput[]
    NOT?: RolWhereInput | RolWhereInput[]
    descripcion?: StringNullableFilter<"Rol"> | string | null
    usuarios?: UsuarioListRelationFilter
  }, "id" | "nombre">

  export type RolOrderByWithAggregationInput = {
    id?: SortOrder
    nombre?: SortOrder
    descripcion?: SortOrderInput | SortOrder
    _count?: RolCountOrderByAggregateInput
    _avg?: RolAvgOrderByAggregateInput
    _max?: RolMaxOrderByAggregateInput
    _min?: RolMinOrderByAggregateInput
    _sum?: RolSumOrderByAggregateInput
  }

  export type RolScalarWhereWithAggregatesInput = {
    AND?: RolScalarWhereWithAggregatesInput | RolScalarWhereWithAggregatesInput[]
    OR?: RolScalarWhereWithAggregatesInput[]
    NOT?: RolScalarWhereWithAggregatesInput | RolScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Rol"> | number
    nombre?: StringWithAggregatesFilter<"Rol"> | string
    descripcion?: StringNullableWithAggregatesFilter<"Rol"> | string | null
  }

  export type UsuarioWhereInput = {
    AND?: UsuarioWhereInput | UsuarioWhereInput[]
    OR?: UsuarioWhereInput[]
    NOT?: UsuarioWhereInput | UsuarioWhereInput[]
    id?: IntFilter<"Usuario"> | number
    nombre?: StringFilter<"Usuario"> | string
    email?: StringFilter<"Usuario"> | string
    passwordHash?: StringFilter<"Usuario"> | string
    rolId?: IntFilter<"Usuario"> | number
    creadoEn?: DateTimeFilter<"Usuario"> | Date | string
    rol?: XOR<RolScalarRelationFilter, RolWhereInput>
    tokens?: RefreshTokenListRelationFilter
    clientes?: UsuarioClienteListRelationFilter
    bitacoras?: BitacoraEstadoListRelationFilter
  }

  export type UsuarioOrderByWithRelationInput = {
    id?: SortOrder
    nombre?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    rolId?: SortOrder
    creadoEn?: SortOrder
    rol?: RolOrderByWithRelationInput
    tokens?: RefreshTokenOrderByRelationAggregateInput
    clientes?: UsuarioClienteOrderByRelationAggregateInput
    bitacoras?: BitacoraEstadoOrderByRelationAggregateInput
  }

  export type UsuarioWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    email?: string
    AND?: UsuarioWhereInput | UsuarioWhereInput[]
    OR?: UsuarioWhereInput[]
    NOT?: UsuarioWhereInput | UsuarioWhereInput[]
    nombre?: StringFilter<"Usuario"> | string
    passwordHash?: StringFilter<"Usuario"> | string
    rolId?: IntFilter<"Usuario"> | number
    creadoEn?: DateTimeFilter<"Usuario"> | Date | string
    rol?: XOR<RolScalarRelationFilter, RolWhereInput>
    tokens?: RefreshTokenListRelationFilter
    clientes?: UsuarioClienteListRelationFilter
    bitacoras?: BitacoraEstadoListRelationFilter
  }, "id" | "email">

  export type UsuarioOrderByWithAggregationInput = {
    id?: SortOrder
    nombre?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    rolId?: SortOrder
    creadoEn?: SortOrder
    _count?: UsuarioCountOrderByAggregateInput
    _avg?: UsuarioAvgOrderByAggregateInput
    _max?: UsuarioMaxOrderByAggregateInput
    _min?: UsuarioMinOrderByAggregateInput
    _sum?: UsuarioSumOrderByAggregateInput
  }

  export type UsuarioScalarWhereWithAggregatesInput = {
    AND?: UsuarioScalarWhereWithAggregatesInput | UsuarioScalarWhereWithAggregatesInput[]
    OR?: UsuarioScalarWhereWithAggregatesInput[]
    NOT?: UsuarioScalarWhereWithAggregatesInput | UsuarioScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Usuario"> | number
    nombre?: StringWithAggregatesFilter<"Usuario"> | string
    email?: StringWithAggregatesFilter<"Usuario"> | string
    passwordHash?: StringWithAggregatesFilter<"Usuario"> | string
    rolId?: IntWithAggregatesFilter<"Usuario"> | number
    creadoEn?: DateTimeWithAggregatesFilter<"Usuario"> | Date | string
  }

  export type RefreshTokenWhereInput = {
    AND?: RefreshTokenWhereInput | RefreshTokenWhereInput[]
    OR?: RefreshTokenWhereInput[]
    NOT?: RefreshTokenWhereInput | RefreshTokenWhereInput[]
    id?: IntFilter<"RefreshToken"> | number
    usuarioId?: IntFilter<"RefreshToken"> | number
    tokenHash?: StringFilter<"RefreshToken"> | string
    caducaEn?: DateTimeFilter<"RefreshToken"> | Date | string
    usuario?: XOR<UsuarioScalarRelationFilter, UsuarioWhereInput>
  }

  export type RefreshTokenOrderByWithRelationInput = {
    id?: SortOrder
    usuarioId?: SortOrder
    tokenHash?: SortOrder
    caducaEn?: SortOrder
    usuario?: UsuarioOrderByWithRelationInput
  }

  export type RefreshTokenWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: RefreshTokenWhereInput | RefreshTokenWhereInput[]
    OR?: RefreshTokenWhereInput[]
    NOT?: RefreshTokenWhereInput | RefreshTokenWhereInput[]
    usuarioId?: IntFilter<"RefreshToken"> | number
    tokenHash?: StringFilter<"RefreshToken"> | string
    caducaEn?: DateTimeFilter<"RefreshToken"> | Date | string
    usuario?: XOR<UsuarioScalarRelationFilter, UsuarioWhereInput>
  }, "id">

  export type RefreshTokenOrderByWithAggregationInput = {
    id?: SortOrder
    usuarioId?: SortOrder
    tokenHash?: SortOrder
    caducaEn?: SortOrder
    _count?: RefreshTokenCountOrderByAggregateInput
    _avg?: RefreshTokenAvgOrderByAggregateInput
    _max?: RefreshTokenMaxOrderByAggregateInput
    _min?: RefreshTokenMinOrderByAggregateInput
    _sum?: RefreshTokenSumOrderByAggregateInput
  }

  export type RefreshTokenScalarWhereWithAggregatesInput = {
    AND?: RefreshTokenScalarWhereWithAggregatesInput | RefreshTokenScalarWhereWithAggregatesInput[]
    OR?: RefreshTokenScalarWhereWithAggregatesInput[]
    NOT?: RefreshTokenScalarWhereWithAggregatesInput | RefreshTokenScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"RefreshToken"> | number
    usuarioId?: IntWithAggregatesFilter<"RefreshToken"> | number
    tokenHash?: StringWithAggregatesFilter<"RefreshToken"> | string
    caducaEn?: DateTimeWithAggregatesFilter<"RefreshToken"> | Date | string
  }

  export type ClienteWhereInput = {
    AND?: ClienteWhereInput | ClienteWhereInput[]
    OR?: ClienteWhereInput[]
    NOT?: ClienteWhereInput | ClienteWhereInput[]
    id?: IntFilter<"Cliente"> | number
    nombre?: StringFilter<"Cliente"> | string
    nit?: StringNullableFilter<"Cliente"> | string | null
    direccion?: StringNullableFilter<"Cliente"> | string | null
    contactoNombre?: StringNullableFilter<"Cliente"> | string | null
    contactoEmail?: StringNullableFilter<"Cliente"> | string | null
    contactoTel?: StringNullableFilter<"Cliente"> | string | null
    creadoEn?: DateTimeFilter<"Cliente"> | Date | string
    usuarios?: UsuarioClienteListRelationFilter
    requisitos?: RequisitoClienteListRelationFilter
  }

  export type ClienteOrderByWithRelationInput = {
    id?: SortOrder
    nombre?: SortOrder
    nit?: SortOrderInput | SortOrder
    direccion?: SortOrderInput | SortOrder
    contactoNombre?: SortOrderInput | SortOrder
    contactoEmail?: SortOrderInput | SortOrder
    contactoTel?: SortOrderInput | SortOrder
    creadoEn?: SortOrder
    usuarios?: UsuarioClienteOrderByRelationAggregateInput
    requisitos?: RequisitoClienteOrderByRelationAggregateInput
  }

  export type ClienteWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: ClienteWhereInput | ClienteWhereInput[]
    OR?: ClienteWhereInput[]
    NOT?: ClienteWhereInput | ClienteWhereInput[]
    nombre?: StringFilter<"Cliente"> | string
    nit?: StringNullableFilter<"Cliente"> | string | null
    direccion?: StringNullableFilter<"Cliente"> | string | null
    contactoNombre?: StringNullableFilter<"Cliente"> | string | null
    contactoEmail?: StringNullableFilter<"Cliente"> | string | null
    contactoTel?: StringNullableFilter<"Cliente"> | string | null
    creadoEn?: DateTimeFilter<"Cliente"> | Date | string
    usuarios?: UsuarioClienteListRelationFilter
    requisitos?: RequisitoClienteListRelationFilter
  }, "id">

  export type ClienteOrderByWithAggregationInput = {
    id?: SortOrder
    nombre?: SortOrder
    nit?: SortOrderInput | SortOrder
    direccion?: SortOrderInput | SortOrder
    contactoNombre?: SortOrderInput | SortOrder
    contactoEmail?: SortOrderInput | SortOrder
    contactoTel?: SortOrderInput | SortOrder
    creadoEn?: SortOrder
    _count?: ClienteCountOrderByAggregateInput
    _avg?: ClienteAvgOrderByAggregateInput
    _max?: ClienteMaxOrderByAggregateInput
    _min?: ClienteMinOrderByAggregateInput
    _sum?: ClienteSumOrderByAggregateInput
  }

  export type ClienteScalarWhereWithAggregatesInput = {
    AND?: ClienteScalarWhereWithAggregatesInput | ClienteScalarWhereWithAggregatesInput[]
    OR?: ClienteScalarWhereWithAggregatesInput[]
    NOT?: ClienteScalarWhereWithAggregatesInput | ClienteScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Cliente"> | number
    nombre?: StringWithAggregatesFilter<"Cliente"> | string
    nit?: StringNullableWithAggregatesFilter<"Cliente"> | string | null
    direccion?: StringNullableWithAggregatesFilter<"Cliente"> | string | null
    contactoNombre?: StringNullableWithAggregatesFilter<"Cliente"> | string | null
    contactoEmail?: StringNullableWithAggregatesFilter<"Cliente"> | string | null
    contactoTel?: StringNullableWithAggregatesFilter<"Cliente"> | string | null
    creadoEn?: DateTimeWithAggregatesFilter<"Cliente"> | Date | string
  }

  export type UsuarioClienteWhereInput = {
    AND?: UsuarioClienteWhereInput | UsuarioClienteWhereInput[]
    OR?: UsuarioClienteWhereInput[]
    NOT?: UsuarioClienteWhereInput | UsuarioClienteWhereInput[]
    usuarioId?: IntFilter<"UsuarioCliente"> | number
    clienteId?: IntFilter<"UsuarioCliente"> | number
    usuario?: XOR<UsuarioScalarRelationFilter, UsuarioWhereInput>
    cliente?: XOR<ClienteScalarRelationFilter, ClienteWhereInput>
  }

  export type UsuarioClienteOrderByWithRelationInput = {
    usuarioId?: SortOrder
    clienteId?: SortOrder
    usuario?: UsuarioOrderByWithRelationInput
    cliente?: ClienteOrderByWithRelationInput
  }

  export type UsuarioClienteWhereUniqueInput = Prisma.AtLeast<{
    usuarioId_clienteId?: UsuarioClienteUsuarioIdClienteIdCompoundUniqueInput
    AND?: UsuarioClienteWhereInput | UsuarioClienteWhereInput[]
    OR?: UsuarioClienteWhereInput[]
    NOT?: UsuarioClienteWhereInput | UsuarioClienteWhereInput[]
    usuarioId?: IntFilter<"UsuarioCliente"> | number
    clienteId?: IntFilter<"UsuarioCliente"> | number
    usuario?: XOR<UsuarioScalarRelationFilter, UsuarioWhereInput>
    cliente?: XOR<ClienteScalarRelationFilter, ClienteWhereInput>
  }, "usuarioId_clienteId">

  export type UsuarioClienteOrderByWithAggregationInput = {
    usuarioId?: SortOrder
    clienteId?: SortOrder
    _count?: UsuarioClienteCountOrderByAggregateInput
    _avg?: UsuarioClienteAvgOrderByAggregateInput
    _max?: UsuarioClienteMaxOrderByAggregateInput
    _min?: UsuarioClienteMinOrderByAggregateInput
    _sum?: UsuarioClienteSumOrderByAggregateInput
  }

  export type UsuarioClienteScalarWhereWithAggregatesInput = {
    AND?: UsuarioClienteScalarWhereWithAggregatesInput | UsuarioClienteScalarWhereWithAggregatesInput[]
    OR?: UsuarioClienteScalarWhereWithAggregatesInput[]
    NOT?: UsuarioClienteScalarWhereWithAggregatesInput | UsuarioClienteScalarWhereWithAggregatesInput[]
    usuarioId?: IntWithAggregatesFilter<"UsuarioCliente"> | number
    clienteId?: IntWithAggregatesFilter<"UsuarioCliente"> | number
  }

  export type TipoRequisitoWhereInput = {
    AND?: TipoRequisitoWhereInput | TipoRequisitoWhereInput[]
    OR?: TipoRequisitoWhereInput[]
    NOT?: TipoRequisitoWhereInput | TipoRequisitoWhereInput[]
    id?: IntFilter<"TipoRequisito"> | number
    nombre?: StringFilter<"TipoRequisito"> | string
    descripcion?: StringNullableFilter<"TipoRequisito"> | string | null
    normas?: NormaListRelationFilter
  }

  export type TipoRequisitoOrderByWithRelationInput = {
    id?: SortOrder
    nombre?: SortOrder
    descripcion?: SortOrderInput | SortOrder
    normas?: NormaOrderByRelationAggregateInput
  }

  export type TipoRequisitoWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    nombre?: string
    AND?: TipoRequisitoWhereInput | TipoRequisitoWhereInput[]
    OR?: TipoRequisitoWhereInput[]
    NOT?: TipoRequisitoWhereInput | TipoRequisitoWhereInput[]
    descripcion?: StringNullableFilter<"TipoRequisito"> | string | null
    normas?: NormaListRelationFilter
  }, "id" | "nombre">

  export type TipoRequisitoOrderByWithAggregationInput = {
    id?: SortOrder
    nombre?: SortOrder
    descripcion?: SortOrderInput | SortOrder
    _count?: TipoRequisitoCountOrderByAggregateInput
    _avg?: TipoRequisitoAvgOrderByAggregateInput
    _max?: TipoRequisitoMaxOrderByAggregateInput
    _min?: TipoRequisitoMinOrderByAggregateInput
    _sum?: TipoRequisitoSumOrderByAggregateInput
  }

  export type TipoRequisitoScalarWhereWithAggregatesInput = {
    AND?: TipoRequisitoScalarWhereWithAggregatesInput | TipoRequisitoScalarWhereWithAggregatesInput[]
    OR?: TipoRequisitoScalarWhereWithAggregatesInput[]
    NOT?: TipoRequisitoScalarWhereWithAggregatesInput | TipoRequisitoScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"TipoRequisito"> | number
    nombre?: StringWithAggregatesFilter<"TipoRequisito"> | string
    descripcion?: StringNullableWithAggregatesFilter<"TipoRequisito"> | string | null
  }

  export type NormaWhereInput = {
    AND?: NormaWhereInput | NormaWhereInput[]
    OR?: NormaWhereInput[]
    NOT?: NormaWhereInput | NormaWhereInput[]
    id?: IntFilter<"Norma"> | number
    codigo?: StringFilter<"Norma"> | string
    titulo?: StringFilter<"Norma"> | string
    tipoId?: IntFilter<"Norma"> | number
    descripcion?: StringNullableFilter<"Norma"> | string | null
    fechaPublicacion?: DateTimeNullableFilter<"Norma"> | Date | string | null
    urlOficial?: StringNullableFilter<"Norma"> | string | null
    tipo?: XOR<TipoRequisitoScalarRelationFilter, TipoRequisitoWhereInput>
    articulos?: ArticuloListRelationFilter
  }

  export type NormaOrderByWithRelationInput = {
    id?: SortOrder
    codigo?: SortOrder
    titulo?: SortOrder
    tipoId?: SortOrder
    descripcion?: SortOrderInput | SortOrder
    fechaPublicacion?: SortOrderInput | SortOrder
    urlOficial?: SortOrderInput | SortOrder
    tipo?: TipoRequisitoOrderByWithRelationInput
    articulos?: ArticuloOrderByRelationAggregateInput
  }

  export type NormaWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: NormaWhereInput | NormaWhereInput[]
    OR?: NormaWhereInput[]
    NOT?: NormaWhereInput | NormaWhereInput[]
    codigo?: StringFilter<"Norma"> | string
    titulo?: StringFilter<"Norma"> | string
    tipoId?: IntFilter<"Norma"> | number
    descripcion?: StringNullableFilter<"Norma"> | string | null
    fechaPublicacion?: DateTimeNullableFilter<"Norma"> | Date | string | null
    urlOficial?: StringNullableFilter<"Norma"> | string | null
    tipo?: XOR<TipoRequisitoScalarRelationFilter, TipoRequisitoWhereInput>
    articulos?: ArticuloListRelationFilter
  }, "id">

  export type NormaOrderByWithAggregationInput = {
    id?: SortOrder
    codigo?: SortOrder
    titulo?: SortOrder
    tipoId?: SortOrder
    descripcion?: SortOrderInput | SortOrder
    fechaPublicacion?: SortOrderInput | SortOrder
    urlOficial?: SortOrderInput | SortOrder
    _count?: NormaCountOrderByAggregateInput
    _avg?: NormaAvgOrderByAggregateInput
    _max?: NormaMaxOrderByAggregateInput
    _min?: NormaMinOrderByAggregateInput
    _sum?: NormaSumOrderByAggregateInput
  }

  export type NormaScalarWhereWithAggregatesInput = {
    AND?: NormaScalarWhereWithAggregatesInput | NormaScalarWhereWithAggregatesInput[]
    OR?: NormaScalarWhereWithAggregatesInput[]
    NOT?: NormaScalarWhereWithAggregatesInput | NormaScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Norma"> | number
    codigo?: StringWithAggregatesFilter<"Norma"> | string
    titulo?: StringWithAggregatesFilter<"Norma"> | string
    tipoId?: IntWithAggregatesFilter<"Norma"> | number
    descripcion?: StringNullableWithAggregatesFilter<"Norma"> | string | null
    fechaPublicacion?: DateTimeNullableWithAggregatesFilter<"Norma"> | Date | string | null
    urlOficial?: StringNullableWithAggregatesFilter<"Norma"> | string | null
  }

  export type ArticuloWhereInput = {
    AND?: ArticuloWhereInput | ArticuloWhereInput[]
    OR?: ArticuloWhereInput[]
    NOT?: ArticuloWhereInput | ArticuloWhereInput[]
    id?: IntFilter<"Articulo"> | number
    normaId?: IntFilter<"Articulo"> | number
    numero?: StringNullableFilter<"Articulo"> | string | null
    titulo?: StringNullableFilter<"Articulo"> | string | null
    texto?: StringNullableFilter<"Articulo"> | string | null
    norma?: XOR<NormaScalarRelationFilter, NormaWhereInput>
    requisitosCliente?: RequisitoClienteListRelationFilter
  }

  export type ArticuloOrderByWithRelationInput = {
    id?: SortOrder
    normaId?: SortOrder
    numero?: SortOrderInput | SortOrder
    titulo?: SortOrderInput | SortOrder
    texto?: SortOrderInput | SortOrder
    norma?: NormaOrderByWithRelationInput
    requisitosCliente?: RequisitoClienteOrderByRelationAggregateInput
  }

  export type ArticuloWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: ArticuloWhereInput | ArticuloWhereInput[]
    OR?: ArticuloWhereInput[]
    NOT?: ArticuloWhereInput | ArticuloWhereInput[]
    normaId?: IntFilter<"Articulo"> | number
    numero?: StringNullableFilter<"Articulo"> | string | null
    titulo?: StringNullableFilter<"Articulo"> | string | null
    texto?: StringNullableFilter<"Articulo"> | string | null
    norma?: XOR<NormaScalarRelationFilter, NormaWhereInput>
    requisitosCliente?: RequisitoClienteListRelationFilter
  }, "id">

  export type ArticuloOrderByWithAggregationInput = {
    id?: SortOrder
    normaId?: SortOrder
    numero?: SortOrderInput | SortOrder
    titulo?: SortOrderInput | SortOrder
    texto?: SortOrderInput | SortOrder
    _count?: ArticuloCountOrderByAggregateInput
    _avg?: ArticuloAvgOrderByAggregateInput
    _max?: ArticuloMaxOrderByAggregateInput
    _min?: ArticuloMinOrderByAggregateInput
    _sum?: ArticuloSumOrderByAggregateInput
  }

  export type ArticuloScalarWhereWithAggregatesInput = {
    AND?: ArticuloScalarWhereWithAggregatesInput | ArticuloScalarWhereWithAggregatesInput[]
    OR?: ArticuloScalarWhereWithAggregatesInput[]
    NOT?: ArticuloScalarWhereWithAggregatesInput | ArticuloScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Articulo"> | number
    normaId?: IntWithAggregatesFilter<"Articulo"> | number
    numero?: StringNullableWithAggregatesFilter<"Articulo"> | string | null
    titulo?: StringNullableWithAggregatesFilter<"Articulo"> | string | null
    texto?: StringNullableWithAggregatesFilter<"Articulo"> | string | null
  }

  export type EstadoWhereInput = {
    AND?: EstadoWhereInput | EstadoWhereInput[]
    OR?: EstadoWhereInput[]
    NOT?: EstadoWhereInput | EstadoWhereInput[]
    id?: IntFilter<"Estado"> | number
    nombre?: StringFilter<"Estado"> | string
    colorHex?: StringNullableFilter<"Estado"> | string | null
    orden?: IntNullableFilter<"Estado"> | number | null
    requisitos?: RequisitoClienteListRelationFilter
    bitacorasAnterior?: BitacoraEstadoListRelationFilter
    bitacorasNuevo?: BitacoraEstadoListRelationFilter
  }

  export type EstadoOrderByWithRelationInput = {
    id?: SortOrder
    nombre?: SortOrder
    colorHex?: SortOrderInput | SortOrder
    orden?: SortOrderInput | SortOrder
    requisitos?: RequisitoClienteOrderByRelationAggregateInput
    bitacorasAnterior?: BitacoraEstadoOrderByRelationAggregateInput
    bitacorasNuevo?: BitacoraEstadoOrderByRelationAggregateInput
  }

  export type EstadoWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    nombre?: string
    AND?: EstadoWhereInput | EstadoWhereInput[]
    OR?: EstadoWhereInput[]
    NOT?: EstadoWhereInput | EstadoWhereInput[]
    colorHex?: StringNullableFilter<"Estado"> | string | null
    orden?: IntNullableFilter<"Estado"> | number | null
    requisitos?: RequisitoClienteListRelationFilter
    bitacorasAnterior?: BitacoraEstadoListRelationFilter
    bitacorasNuevo?: BitacoraEstadoListRelationFilter
  }, "id" | "nombre">

  export type EstadoOrderByWithAggregationInput = {
    id?: SortOrder
    nombre?: SortOrder
    colorHex?: SortOrderInput | SortOrder
    orden?: SortOrderInput | SortOrder
    _count?: EstadoCountOrderByAggregateInput
    _avg?: EstadoAvgOrderByAggregateInput
    _max?: EstadoMaxOrderByAggregateInput
    _min?: EstadoMinOrderByAggregateInput
    _sum?: EstadoSumOrderByAggregateInput
  }

  export type EstadoScalarWhereWithAggregatesInput = {
    AND?: EstadoScalarWhereWithAggregatesInput | EstadoScalarWhereWithAggregatesInput[]
    OR?: EstadoScalarWhereWithAggregatesInput[]
    NOT?: EstadoScalarWhereWithAggregatesInput | EstadoScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Estado"> | number
    nombre?: StringWithAggregatesFilter<"Estado"> | string
    colorHex?: StringNullableWithAggregatesFilter<"Estado"> | string | null
    orden?: IntNullableWithAggregatesFilter<"Estado"> | number | null
  }

  export type RequisitoClienteWhereInput = {
    AND?: RequisitoClienteWhereInput | RequisitoClienteWhereInput[]
    OR?: RequisitoClienteWhereInput[]
    NOT?: RequisitoClienteWhereInput | RequisitoClienteWhereInput[]
    id?: IntFilter<"RequisitoCliente"> | number
    clienteId?: IntFilter<"RequisitoCliente"> | number
    articuloId?: IntFilter<"RequisitoCliente"> | number
    estadoId?: IntNullableFilter<"RequisitoCliente"> | number | null
    nombreDocEntregado?: StringNullableFilter<"RequisitoCliente"> | string | null
    fechaEntrega?: DateTimeNullableFilter<"RequisitoCliente"> | Date | string | null
    evidenciaUrl?: StringNullableFilter<"RequisitoCliente"> | string | null
    observaciones?: StringNullableFilter<"RequisitoCliente"> | string | null
    actualizadoEn?: DateTimeFilter<"RequisitoCliente"> | Date | string
    cliente?: XOR<ClienteScalarRelationFilter, ClienteWhereInput>
    articulo?: XOR<ArticuloScalarRelationFilter, ArticuloWhereInput>
    estado?: XOR<EstadoNullableScalarRelationFilter, EstadoWhereInput> | null
    bitacora?: BitacoraEstadoListRelationFilter
  }

  export type RequisitoClienteOrderByWithRelationInput = {
    id?: SortOrder
    clienteId?: SortOrder
    articuloId?: SortOrder
    estadoId?: SortOrderInput | SortOrder
    nombreDocEntregado?: SortOrderInput | SortOrder
    fechaEntrega?: SortOrderInput | SortOrder
    evidenciaUrl?: SortOrderInput | SortOrder
    observaciones?: SortOrderInput | SortOrder
    actualizadoEn?: SortOrder
    cliente?: ClienteOrderByWithRelationInput
    articulo?: ArticuloOrderByWithRelationInput
    estado?: EstadoOrderByWithRelationInput
    bitacora?: BitacoraEstadoOrderByRelationAggregateInput
  }

  export type RequisitoClienteWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: RequisitoClienteWhereInput | RequisitoClienteWhereInput[]
    OR?: RequisitoClienteWhereInput[]
    NOT?: RequisitoClienteWhereInput | RequisitoClienteWhereInput[]
    clienteId?: IntFilter<"RequisitoCliente"> | number
    articuloId?: IntFilter<"RequisitoCliente"> | number
    estadoId?: IntNullableFilter<"RequisitoCliente"> | number | null
    nombreDocEntregado?: StringNullableFilter<"RequisitoCliente"> | string | null
    fechaEntrega?: DateTimeNullableFilter<"RequisitoCliente"> | Date | string | null
    evidenciaUrl?: StringNullableFilter<"RequisitoCliente"> | string | null
    observaciones?: StringNullableFilter<"RequisitoCliente"> | string | null
    actualizadoEn?: DateTimeFilter<"RequisitoCliente"> | Date | string
    cliente?: XOR<ClienteScalarRelationFilter, ClienteWhereInput>
    articulo?: XOR<ArticuloScalarRelationFilter, ArticuloWhereInput>
    estado?: XOR<EstadoNullableScalarRelationFilter, EstadoWhereInput> | null
    bitacora?: BitacoraEstadoListRelationFilter
  }, "id">

  export type RequisitoClienteOrderByWithAggregationInput = {
    id?: SortOrder
    clienteId?: SortOrder
    articuloId?: SortOrder
    estadoId?: SortOrderInput | SortOrder
    nombreDocEntregado?: SortOrderInput | SortOrder
    fechaEntrega?: SortOrderInput | SortOrder
    evidenciaUrl?: SortOrderInput | SortOrder
    observaciones?: SortOrderInput | SortOrder
    actualizadoEn?: SortOrder
    _count?: RequisitoClienteCountOrderByAggregateInput
    _avg?: RequisitoClienteAvgOrderByAggregateInput
    _max?: RequisitoClienteMaxOrderByAggregateInput
    _min?: RequisitoClienteMinOrderByAggregateInput
    _sum?: RequisitoClienteSumOrderByAggregateInput
  }

  export type RequisitoClienteScalarWhereWithAggregatesInput = {
    AND?: RequisitoClienteScalarWhereWithAggregatesInput | RequisitoClienteScalarWhereWithAggregatesInput[]
    OR?: RequisitoClienteScalarWhereWithAggregatesInput[]
    NOT?: RequisitoClienteScalarWhereWithAggregatesInput | RequisitoClienteScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"RequisitoCliente"> | number
    clienteId?: IntWithAggregatesFilter<"RequisitoCliente"> | number
    articuloId?: IntWithAggregatesFilter<"RequisitoCliente"> | number
    estadoId?: IntNullableWithAggregatesFilter<"RequisitoCliente"> | number | null
    nombreDocEntregado?: StringNullableWithAggregatesFilter<"RequisitoCliente"> | string | null
    fechaEntrega?: DateTimeNullableWithAggregatesFilter<"RequisitoCliente"> | Date | string | null
    evidenciaUrl?: StringNullableWithAggregatesFilter<"RequisitoCliente"> | string | null
    observaciones?: StringNullableWithAggregatesFilter<"RequisitoCliente"> | string | null
    actualizadoEn?: DateTimeWithAggregatesFilter<"RequisitoCliente"> | Date | string
  }

  export type BitacoraEstadoWhereInput = {
    AND?: BitacoraEstadoWhereInput | BitacoraEstadoWhereInput[]
    OR?: BitacoraEstadoWhereInput[]
    NOT?: BitacoraEstadoWhereInput | BitacoraEstadoWhereInput[]
    id?: IntFilter<"BitacoraEstado"> | number
    reqClienteId?: IntFilter<"BitacoraEstado"> | number
    estadoAnterior?: IntNullableFilter<"BitacoraEstado"> | number | null
    estadoNuevo?: IntFilter<"BitacoraEstado"> | number
    usuarioId?: IntFilter<"BitacoraEstado"> | number
    creadoEn?: DateTimeFilter<"BitacoraEstado"> | Date | string
    requisito?: XOR<RequisitoClienteScalarRelationFilter, RequisitoClienteWhereInput>
    anterior?: XOR<EstadoNullableScalarRelationFilter, EstadoWhereInput> | null
    nuevo?: XOR<EstadoScalarRelationFilter, EstadoWhereInput>
    usuario?: XOR<UsuarioScalarRelationFilter, UsuarioWhereInput>
  }

  export type BitacoraEstadoOrderByWithRelationInput = {
    id?: SortOrder
    reqClienteId?: SortOrder
    estadoAnterior?: SortOrderInput | SortOrder
    estadoNuevo?: SortOrder
    usuarioId?: SortOrder
    creadoEn?: SortOrder
    requisito?: RequisitoClienteOrderByWithRelationInput
    anterior?: EstadoOrderByWithRelationInput
    nuevo?: EstadoOrderByWithRelationInput
    usuario?: UsuarioOrderByWithRelationInput
  }

  export type BitacoraEstadoWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: BitacoraEstadoWhereInput | BitacoraEstadoWhereInput[]
    OR?: BitacoraEstadoWhereInput[]
    NOT?: BitacoraEstadoWhereInput | BitacoraEstadoWhereInput[]
    reqClienteId?: IntFilter<"BitacoraEstado"> | number
    estadoAnterior?: IntNullableFilter<"BitacoraEstado"> | number | null
    estadoNuevo?: IntFilter<"BitacoraEstado"> | number
    usuarioId?: IntFilter<"BitacoraEstado"> | number
    creadoEn?: DateTimeFilter<"BitacoraEstado"> | Date | string
    requisito?: XOR<RequisitoClienteScalarRelationFilter, RequisitoClienteWhereInput>
    anterior?: XOR<EstadoNullableScalarRelationFilter, EstadoWhereInput> | null
    nuevo?: XOR<EstadoScalarRelationFilter, EstadoWhereInput>
    usuario?: XOR<UsuarioScalarRelationFilter, UsuarioWhereInput>
  }, "id">

  export type BitacoraEstadoOrderByWithAggregationInput = {
    id?: SortOrder
    reqClienteId?: SortOrder
    estadoAnterior?: SortOrderInput | SortOrder
    estadoNuevo?: SortOrder
    usuarioId?: SortOrder
    creadoEn?: SortOrder
    _count?: BitacoraEstadoCountOrderByAggregateInput
    _avg?: BitacoraEstadoAvgOrderByAggregateInput
    _max?: BitacoraEstadoMaxOrderByAggregateInput
    _min?: BitacoraEstadoMinOrderByAggregateInput
    _sum?: BitacoraEstadoSumOrderByAggregateInput
  }

  export type BitacoraEstadoScalarWhereWithAggregatesInput = {
    AND?: BitacoraEstadoScalarWhereWithAggregatesInput | BitacoraEstadoScalarWhereWithAggregatesInput[]
    OR?: BitacoraEstadoScalarWhereWithAggregatesInput[]
    NOT?: BitacoraEstadoScalarWhereWithAggregatesInput | BitacoraEstadoScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"BitacoraEstado"> | number
    reqClienteId?: IntWithAggregatesFilter<"BitacoraEstado"> | number
    estadoAnterior?: IntNullableWithAggregatesFilter<"BitacoraEstado"> | number | null
    estadoNuevo?: IntWithAggregatesFilter<"BitacoraEstado"> | number
    usuarioId?: IntWithAggregatesFilter<"BitacoraEstado"> | number
    creadoEn?: DateTimeWithAggregatesFilter<"BitacoraEstado"> | Date | string
  }

  export type RolCreateInput = {
    nombre: string
    descripcion?: string | null
    usuarios?: UsuarioCreateNestedManyWithoutRolInput
  }

  export type RolUncheckedCreateInput = {
    id?: number
    nombre: string
    descripcion?: string | null
    usuarios?: UsuarioUncheckedCreateNestedManyWithoutRolInput
  }

  export type RolUpdateInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    usuarios?: UsuarioUpdateManyWithoutRolNestedInput
  }

  export type RolUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    usuarios?: UsuarioUncheckedUpdateManyWithoutRolNestedInput
  }

  export type RolCreateManyInput = {
    id?: number
    nombre: string
    descripcion?: string | null
  }

  export type RolUpdateManyMutationInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type RolUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type UsuarioCreateInput = {
    nombre: string
    email: string
    passwordHash: string
    creadoEn?: Date | string
    rol: RolCreateNestedOneWithoutUsuariosInput
    tokens?: RefreshTokenCreateNestedManyWithoutUsuarioInput
    clientes?: UsuarioClienteCreateNestedManyWithoutUsuarioInput
    bitacoras?: BitacoraEstadoCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioUncheckedCreateInput = {
    id?: number
    nombre: string
    email: string
    passwordHash: string
    rolId: number
    creadoEn?: Date | string
    tokens?: RefreshTokenUncheckedCreateNestedManyWithoutUsuarioInput
    clientes?: UsuarioClienteUncheckedCreateNestedManyWithoutUsuarioInput
    bitacoras?: BitacoraEstadoUncheckedCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioUpdateInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
    rol?: RolUpdateOneRequiredWithoutUsuariosNestedInput
    tokens?: RefreshTokenUpdateManyWithoutUsuarioNestedInput
    clientes?: UsuarioClienteUpdateManyWithoutUsuarioNestedInput
    bitacoras?: BitacoraEstadoUpdateManyWithoutUsuarioNestedInput
  }

  export type UsuarioUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    rolId?: IntFieldUpdateOperationsInput | number
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
    tokens?: RefreshTokenUncheckedUpdateManyWithoutUsuarioNestedInput
    clientes?: UsuarioClienteUncheckedUpdateManyWithoutUsuarioNestedInput
    bitacoras?: BitacoraEstadoUncheckedUpdateManyWithoutUsuarioNestedInput
  }

  export type UsuarioCreateManyInput = {
    id?: number
    nombre: string
    email: string
    passwordHash: string
    rolId: number
    creadoEn?: Date | string
  }

  export type UsuarioUpdateManyMutationInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UsuarioUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    rolId?: IntFieldUpdateOperationsInput | number
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RefreshTokenCreateInput = {
    tokenHash: string
    caducaEn: Date | string
    usuario: UsuarioCreateNestedOneWithoutTokensInput
  }

  export type RefreshTokenUncheckedCreateInput = {
    id?: number
    usuarioId: number
    tokenHash: string
    caducaEn: Date | string
  }

  export type RefreshTokenUpdateInput = {
    tokenHash?: StringFieldUpdateOperationsInput | string
    caducaEn?: DateTimeFieldUpdateOperationsInput | Date | string
    usuario?: UsuarioUpdateOneRequiredWithoutTokensNestedInput
  }

  export type RefreshTokenUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    usuarioId?: IntFieldUpdateOperationsInput | number
    tokenHash?: StringFieldUpdateOperationsInput | string
    caducaEn?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RefreshTokenCreateManyInput = {
    id?: number
    usuarioId: number
    tokenHash: string
    caducaEn: Date | string
  }

  export type RefreshTokenUpdateManyMutationInput = {
    tokenHash?: StringFieldUpdateOperationsInput | string
    caducaEn?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RefreshTokenUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    usuarioId?: IntFieldUpdateOperationsInput | number
    tokenHash?: StringFieldUpdateOperationsInput | string
    caducaEn?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ClienteCreateInput = {
    nombre: string
    nit?: string | null
    direccion?: string | null
    contactoNombre?: string | null
    contactoEmail?: string | null
    contactoTel?: string | null
    creadoEn?: Date | string
    usuarios?: UsuarioClienteCreateNestedManyWithoutClienteInput
    requisitos?: RequisitoClienteCreateNestedManyWithoutClienteInput
  }

  export type ClienteUncheckedCreateInput = {
    id?: number
    nombre: string
    nit?: string | null
    direccion?: string | null
    contactoNombre?: string | null
    contactoEmail?: string | null
    contactoTel?: string | null
    creadoEn?: Date | string
    usuarios?: UsuarioClienteUncheckedCreateNestedManyWithoutClienteInput
    requisitos?: RequisitoClienteUncheckedCreateNestedManyWithoutClienteInput
  }

  export type ClienteUpdateInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    nit?: NullableStringFieldUpdateOperationsInput | string | null
    direccion?: NullableStringFieldUpdateOperationsInput | string | null
    contactoNombre?: NullableStringFieldUpdateOperationsInput | string | null
    contactoEmail?: NullableStringFieldUpdateOperationsInput | string | null
    contactoTel?: NullableStringFieldUpdateOperationsInput | string | null
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
    usuarios?: UsuarioClienteUpdateManyWithoutClienteNestedInput
    requisitos?: RequisitoClienteUpdateManyWithoutClienteNestedInput
  }

  export type ClienteUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    nit?: NullableStringFieldUpdateOperationsInput | string | null
    direccion?: NullableStringFieldUpdateOperationsInput | string | null
    contactoNombre?: NullableStringFieldUpdateOperationsInput | string | null
    contactoEmail?: NullableStringFieldUpdateOperationsInput | string | null
    contactoTel?: NullableStringFieldUpdateOperationsInput | string | null
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
    usuarios?: UsuarioClienteUncheckedUpdateManyWithoutClienteNestedInput
    requisitos?: RequisitoClienteUncheckedUpdateManyWithoutClienteNestedInput
  }

  export type ClienteCreateManyInput = {
    id?: number
    nombre: string
    nit?: string | null
    direccion?: string | null
    contactoNombre?: string | null
    contactoEmail?: string | null
    contactoTel?: string | null
    creadoEn?: Date | string
  }

  export type ClienteUpdateManyMutationInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    nit?: NullableStringFieldUpdateOperationsInput | string | null
    direccion?: NullableStringFieldUpdateOperationsInput | string | null
    contactoNombre?: NullableStringFieldUpdateOperationsInput | string | null
    contactoEmail?: NullableStringFieldUpdateOperationsInput | string | null
    contactoTel?: NullableStringFieldUpdateOperationsInput | string | null
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ClienteUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    nit?: NullableStringFieldUpdateOperationsInput | string | null
    direccion?: NullableStringFieldUpdateOperationsInput | string | null
    contactoNombre?: NullableStringFieldUpdateOperationsInput | string | null
    contactoEmail?: NullableStringFieldUpdateOperationsInput | string | null
    contactoTel?: NullableStringFieldUpdateOperationsInput | string | null
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UsuarioClienteCreateInput = {
    usuario: UsuarioCreateNestedOneWithoutClientesInput
    cliente: ClienteCreateNestedOneWithoutUsuariosInput
  }

  export type UsuarioClienteUncheckedCreateInput = {
    usuarioId: number
    clienteId: number
  }

  export type UsuarioClienteUpdateInput = {
    usuario?: UsuarioUpdateOneRequiredWithoutClientesNestedInput
    cliente?: ClienteUpdateOneRequiredWithoutUsuariosNestedInput
  }

  export type UsuarioClienteUncheckedUpdateInput = {
    usuarioId?: IntFieldUpdateOperationsInput | number
    clienteId?: IntFieldUpdateOperationsInput | number
  }

  export type UsuarioClienteCreateManyInput = {
    usuarioId: number
    clienteId: number
  }

  export type UsuarioClienteUpdateManyMutationInput = {

  }

  export type UsuarioClienteUncheckedUpdateManyInput = {
    usuarioId?: IntFieldUpdateOperationsInput | number
    clienteId?: IntFieldUpdateOperationsInput | number
  }

  export type TipoRequisitoCreateInput = {
    nombre: string
    descripcion?: string | null
    normas?: NormaCreateNestedManyWithoutTipoInput
  }

  export type TipoRequisitoUncheckedCreateInput = {
    id?: number
    nombre: string
    descripcion?: string | null
    normas?: NormaUncheckedCreateNestedManyWithoutTipoInput
  }

  export type TipoRequisitoUpdateInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    normas?: NormaUpdateManyWithoutTipoNestedInput
  }

  export type TipoRequisitoUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    normas?: NormaUncheckedUpdateManyWithoutTipoNestedInput
  }

  export type TipoRequisitoCreateManyInput = {
    id?: number
    nombre: string
    descripcion?: string | null
  }

  export type TipoRequisitoUpdateManyMutationInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type TipoRequisitoUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type NormaCreateInput = {
    codigo: string
    titulo: string
    descripcion?: string | null
    fechaPublicacion?: Date | string | null
    urlOficial?: string | null
    tipo: TipoRequisitoCreateNestedOneWithoutNormasInput
    articulos?: ArticuloCreateNestedManyWithoutNormaInput
  }

  export type NormaUncheckedCreateInput = {
    id?: number
    codigo: string
    titulo: string
    tipoId: number
    descripcion?: string | null
    fechaPublicacion?: Date | string | null
    urlOficial?: string | null
    articulos?: ArticuloUncheckedCreateNestedManyWithoutNormaInput
  }

  export type NormaUpdateInput = {
    codigo?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    fechaPublicacion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    urlOficial?: NullableStringFieldUpdateOperationsInput | string | null
    tipo?: TipoRequisitoUpdateOneRequiredWithoutNormasNestedInput
    articulos?: ArticuloUpdateManyWithoutNormaNestedInput
  }

  export type NormaUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    codigo?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    tipoId?: IntFieldUpdateOperationsInput | number
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    fechaPublicacion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    urlOficial?: NullableStringFieldUpdateOperationsInput | string | null
    articulos?: ArticuloUncheckedUpdateManyWithoutNormaNestedInput
  }

  export type NormaCreateManyInput = {
    id?: number
    codigo: string
    titulo: string
    tipoId: number
    descripcion?: string | null
    fechaPublicacion?: Date | string | null
    urlOficial?: string | null
  }

  export type NormaUpdateManyMutationInput = {
    codigo?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    fechaPublicacion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    urlOficial?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type NormaUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    codigo?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    tipoId?: IntFieldUpdateOperationsInput | number
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    fechaPublicacion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    urlOficial?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ArticuloCreateInput = {
    numero?: string | null
    titulo?: string | null
    texto?: string | null
    norma: NormaCreateNestedOneWithoutArticulosInput
    requisitosCliente?: RequisitoClienteCreateNestedManyWithoutArticuloInput
  }

  export type ArticuloUncheckedCreateInput = {
    id?: number
    normaId: number
    numero?: string | null
    titulo?: string | null
    texto?: string | null
    requisitosCliente?: RequisitoClienteUncheckedCreateNestedManyWithoutArticuloInput
  }

  export type ArticuloUpdateInput = {
    numero?: NullableStringFieldUpdateOperationsInput | string | null
    titulo?: NullableStringFieldUpdateOperationsInput | string | null
    texto?: NullableStringFieldUpdateOperationsInput | string | null
    norma?: NormaUpdateOneRequiredWithoutArticulosNestedInput
    requisitosCliente?: RequisitoClienteUpdateManyWithoutArticuloNestedInput
  }

  export type ArticuloUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    normaId?: IntFieldUpdateOperationsInput | number
    numero?: NullableStringFieldUpdateOperationsInput | string | null
    titulo?: NullableStringFieldUpdateOperationsInput | string | null
    texto?: NullableStringFieldUpdateOperationsInput | string | null
    requisitosCliente?: RequisitoClienteUncheckedUpdateManyWithoutArticuloNestedInput
  }

  export type ArticuloCreateManyInput = {
    id?: number
    normaId: number
    numero?: string | null
    titulo?: string | null
    texto?: string | null
  }

  export type ArticuloUpdateManyMutationInput = {
    numero?: NullableStringFieldUpdateOperationsInput | string | null
    titulo?: NullableStringFieldUpdateOperationsInput | string | null
    texto?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ArticuloUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    normaId?: IntFieldUpdateOperationsInput | number
    numero?: NullableStringFieldUpdateOperationsInput | string | null
    titulo?: NullableStringFieldUpdateOperationsInput | string | null
    texto?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type EstadoCreateInput = {
    nombre: string
    colorHex?: string | null
    orden?: number | null
    requisitos?: RequisitoClienteCreateNestedManyWithoutEstadoInput
    bitacorasAnterior?: BitacoraEstadoCreateNestedManyWithoutAnteriorInput
    bitacorasNuevo?: BitacoraEstadoCreateNestedManyWithoutNuevoInput
  }

  export type EstadoUncheckedCreateInput = {
    id?: number
    nombre: string
    colorHex?: string | null
    orden?: number | null
    requisitos?: RequisitoClienteUncheckedCreateNestedManyWithoutEstadoInput
    bitacorasAnterior?: BitacoraEstadoUncheckedCreateNestedManyWithoutAnteriorInput
    bitacorasNuevo?: BitacoraEstadoUncheckedCreateNestedManyWithoutNuevoInput
  }

  export type EstadoUpdateInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    colorHex?: NullableStringFieldUpdateOperationsInput | string | null
    orden?: NullableIntFieldUpdateOperationsInput | number | null
    requisitos?: RequisitoClienteUpdateManyWithoutEstadoNestedInput
    bitacorasAnterior?: BitacoraEstadoUpdateManyWithoutAnteriorNestedInput
    bitacorasNuevo?: BitacoraEstadoUpdateManyWithoutNuevoNestedInput
  }

  export type EstadoUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    colorHex?: NullableStringFieldUpdateOperationsInput | string | null
    orden?: NullableIntFieldUpdateOperationsInput | number | null
    requisitos?: RequisitoClienteUncheckedUpdateManyWithoutEstadoNestedInput
    bitacorasAnterior?: BitacoraEstadoUncheckedUpdateManyWithoutAnteriorNestedInput
    bitacorasNuevo?: BitacoraEstadoUncheckedUpdateManyWithoutNuevoNestedInput
  }

  export type EstadoCreateManyInput = {
    id?: number
    nombre: string
    colorHex?: string | null
    orden?: number | null
  }

  export type EstadoUpdateManyMutationInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    colorHex?: NullableStringFieldUpdateOperationsInput | string | null
    orden?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type EstadoUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    colorHex?: NullableStringFieldUpdateOperationsInput | string | null
    orden?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type RequisitoClienteCreateInput = {
    nombreDocEntregado?: string | null
    fechaEntrega?: Date | string | null
    evidenciaUrl?: string | null
    observaciones?: string | null
    actualizadoEn?: Date | string
    cliente: ClienteCreateNestedOneWithoutRequisitosInput
    articulo: ArticuloCreateNestedOneWithoutRequisitosClienteInput
    estado?: EstadoCreateNestedOneWithoutRequisitosInput
    bitacora?: BitacoraEstadoCreateNestedManyWithoutRequisitoInput
  }

  export type RequisitoClienteUncheckedCreateInput = {
    id?: number
    clienteId: number
    articuloId: number
    estadoId?: number | null
    nombreDocEntregado?: string | null
    fechaEntrega?: Date | string | null
    evidenciaUrl?: string | null
    observaciones?: string | null
    actualizadoEn?: Date | string
    bitacora?: BitacoraEstadoUncheckedCreateNestedManyWithoutRequisitoInput
  }

  export type RequisitoClienteUpdateInput = {
    nombreDocEntregado?: NullableStringFieldUpdateOperationsInput | string | null
    fechaEntrega?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    evidenciaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    actualizadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
    cliente?: ClienteUpdateOneRequiredWithoutRequisitosNestedInput
    articulo?: ArticuloUpdateOneRequiredWithoutRequisitosClienteNestedInput
    estado?: EstadoUpdateOneWithoutRequisitosNestedInput
    bitacora?: BitacoraEstadoUpdateManyWithoutRequisitoNestedInput
  }

  export type RequisitoClienteUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    clienteId?: IntFieldUpdateOperationsInput | number
    articuloId?: IntFieldUpdateOperationsInput | number
    estadoId?: NullableIntFieldUpdateOperationsInput | number | null
    nombreDocEntregado?: NullableStringFieldUpdateOperationsInput | string | null
    fechaEntrega?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    evidenciaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    actualizadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
    bitacora?: BitacoraEstadoUncheckedUpdateManyWithoutRequisitoNestedInput
  }

  export type RequisitoClienteCreateManyInput = {
    id?: number
    clienteId: number
    articuloId: number
    estadoId?: number | null
    nombreDocEntregado?: string | null
    fechaEntrega?: Date | string | null
    evidenciaUrl?: string | null
    observaciones?: string | null
    actualizadoEn?: Date | string
  }

  export type RequisitoClienteUpdateManyMutationInput = {
    nombreDocEntregado?: NullableStringFieldUpdateOperationsInput | string | null
    fechaEntrega?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    evidenciaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    actualizadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RequisitoClienteUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    clienteId?: IntFieldUpdateOperationsInput | number
    articuloId?: IntFieldUpdateOperationsInput | number
    estadoId?: NullableIntFieldUpdateOperationsInput | number | null
    nombreDocEntregado?: NullableStringFieldUpdateOperationsInput | string | null
    fechaEntrega?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    evidenciaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    actualizadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BitacoraEstadoCreateInput = {
    creadoEn?: Date | string
    requisito: RequisitoClienteCreateNestedOneWithoutBitacoraInput
    anterior?: EstadoCreateNestedOneWithoutBitacorasAnteriorInput
    nuevo: EstadoCreateNestedOneWithoutBitacorasNuevoInput
    usuario: UsuarioCreateNestedOneWithoutBitacorasInput
  }

  export type BitacoraEstadoUncheckedCreateInput = {
    id?: number
    reqClienteId: number
    estadoAnterior?: number | null
    estadoNuevo: number
    usuarioId: number
    creadoEn?: Date | string
  }

  export type BitacoraEstadoUpdateInput = {
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
    requisito?: RequisitoClienteUpdateOneRequiredWithoutBitacoraNestedInput
    anterior?: EstadoUpdateOneWithoutBitacorasAnteriorNestedInput
    nuevo?: EstadoUpdateOneRequiredWithoutBitacorasNuevoNestedInput
    usuario?: UsuarioUpdateOneRequiredWithoutBitacorasNestedInput
  }

  export type BitacoraEstadoUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    reqClienteId?: IntFieldUpdateOperationsInput | number
    estadoAnterior?: NullableIntFieldUpdateOperationsInput | number | null
    estadoNuevo?: IntFieldUpdateOperationsInput | number
    usuarioId?: IntFieldUpdateOperationsInput | number
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BitacoraEstadoCreateManyInput = {
    id?: number
    reqClienteId: number
    estadoAnterior?: number | null
    estadoNuevo: number
    usuarioId: number
    creadoEn?: Date | string
  }

  export type BitacoraEstadoUpdateManyMutationInput = {
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BitacoraEstadoUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    reqClienteId?: IntFieldUpdateOperationsInput | number
    estadoAnterior?: NullableIntFieldUpdateOperationsInput | number | null
    estadoNuevo?: IntFieldUpdateOperationsInput | number
    usuarioId?: IntFieldUpdateOperationsInput | number
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type UsuarioListRelationFilter = {
    every?: UsuarioWhereInput
    some?: UsuarioWhereInput
    none?: UsuarioWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type UsuarioOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RolCountOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    descripcion?: SortOrder
  }

  export type RolAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type RolMaxOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    descripcion?: SortOrder
  }

  export type RolMinOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    descripcion?: SortOrder
  }

  export type RolSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type RolScalarRelationFilter = {
    is?: RolWhereInput
    isNot?: RolWhereInput
  }

  export type RefreshTokenListRelationFilter = {
    every?: RefreshTokenWhereInput
    some?: RefreshTokenWhereInput
    none?: RefreshTokenWhereInput
  }

  export type UsuarioClienteListRelationFilter = {
    every?: UsuarioClienteWhereInput
    some?: UsuarioClienteWhereInput
    none?: UsuarioClienteWhereInput
  }

  export type BitacoraEstadoListRelationFilter = {
    every?: BitacoraEstadoWhereInput
    some?: BitacoraEstadoWhereInput
    none?: BitacoraEstadoWhereInput
  }

  export type RefreshTokenOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UsuarioClienteOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type BitacoraEstadoOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UsuarioCountOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    rolId?: SortOrder
    creadoEn?: SortOrder
  }

  export type UsuarioAvgOrderByAggregateInput = {
    id?: SortOrder
    rolId?: SortOrder
  }

  export type UsuarioMaxOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    rolId?: SortOrder
    creadoEn?: SortOrder
  }

  export type UsuarioMinOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    rolId?: SortOrder
    creadoEn?: SortOrder
  }

  export type UsuarioSumOrderByAggregateInput = {
    id?: SortOrder
    rolId?: SortOrder
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type UsuarioScalarRelationFilter = {
    is?: UsuarioWhereInput
    isNot?: UsuarioWhereInput
  }

  export type RefreshTokenCountOrderByAggregateInput = {
    id?: SortOrder
    usuarioId?: SortOrder
    tokenHash?: SortOrder
    caducaEn?: SortOrder
  }

  export type RefreshTokenAvgOrderByAggregateInput = {
    id?: SortOrder
    usuarioId?: SortOrder
  }

  export type RefreshTokenMaxOrderByAggregateInput = {
    id?: SortOrder
    usuarioId?: SortOrder
    tokenHash?: SortOrder
    caducaEn?: SortOrder
  }

  export type RefreshTokenMinOrderByAggregateInput = {
    id?: SortOrder
    usuarioId?: SortOrder
    tokenHash?: SortOrder
    caducaEn?: SortOrder
  }

  export type RefreshTokenSumOrderByAggregateInput = {
    id?: SortOrder
    usuarioId?: SortOrder
  }

  export type RequisitoClienteListRelationFilter = {
    every?: RequisitoClienteWhereInput
    some?: RequisitoClienteWhereInput
    none?: RequisitoClienteWhereInput
  }

  export type RequisitoClienteOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ClienteCountOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    nit?: SortOrder
    direccion?: SortOrder
    contactoNombre?: SortOrder
    contactoEmail?: SortOrder
    contactoTel?: SortOrder
    creadoEn?: SortOrder
  }

  export type ClienteAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type ClienteMaxOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    nit?: SortOrder
    direccion?: SortOrder
    contactoNombre?: SortOrder
    contactoEmail?: SortOrder
    contactoTel?: SortOrder
    creadoEn?: SortOrder
  }

  export type ClienteMinOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    nit?: SortOrder
    direccion?: SortOrder
    contactoNombre?: SortOrder
    contactoEmail?: SortOrder
    contactoTel?: SortOrder
    creadoEn?: SortOrder
  }

  export type ClienteSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type ClienteScalarRelationFilter = {
    is?: ClienteWhereInput
    isNot?: ClienteWhereInput
  }

  export type UsuarioClienteUsuarioIdClienteIdCompoundUniqueInput = {
    usuarioId: number
    clienteId: number
  }

  export type UsuarioClienteCountOrderByAggregateInput = {
    usuarioId?: SortOrder
    clienteId?: SortOrder
  }

  export type UsuarioClienteAvgOrderByAggregateInput = {
    usuarioId?: SortOrder
    clienteId?: SortOrder
  }

  export type UsuarioClienteMaxOrderByAggregateInput = {
    usuarioId?: SortOrder
    clienteId?: SortOrder
  }

  export type UsuarioClienteMinOrderByAggregateInput = {
    usuarioId?: SortOrder
    clienteId?: SortOrder
  }

  export type UsuarioClienteSumOrderByAggregateInput = {
    usuarioId?: SortOrder
    clienteId?: SortOrder
  }

  export type NormaListRelationFilter = {
    every?: NormaWhereInput
    some?: NormaWhereInput
    none?: NormaWhereInput
  }

  export type NormaOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TipoRequisitoCountOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    descripcion?: SortOrder
  }

  export type TipoRequisitoAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type TipoRequisitoMaxOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    descripcion?: SortOrder
  }

  export type TipoRequisitoMinOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    descripcion?: SortOrder
  }

  export type TipoRequisitoSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type TipoRequisitoScalarRelationFilter = {
    is?: TipoRequisitoWhereInput
    isNot?: TipoRequisitoWhereInput
  }

  export type ArticuloListRelationFilter = {
    every?: ArticuloWhereInput
    some?: ArticuloWhereInput
    none?: ArticuloWhereInput
  }

  export type ArticuloOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type NormaCountOrderByAggregateInput = {
    id?: SortOrder
    codigo?: SortOrder
    titulo?: SortOrder
    tipoId?: SortOrder
    descripcion?: SortOrder
    fechaPublicacion?: SortOrder
    urlOficial?: SortOrder
  }

  export type NormaAvgOrderByAggregateInput = {
    id?: SortOrder
    tipoId?: SortOrder
  }

  export type NormaMaxOrderByAggregateInput = {
    id?: SortOrder
    codigo?: SortOrder
    titulo?: SortOrder
    tipoId?: SortOrder
    descripcion?: SortOrder
    fechaPublicacion?: SortOrder
    urlOficial?: SortOrder
  }

  export type NormaMinOrderByAggregateInput = {
    id?: SortOrder
    codigo?: SortOrder
    titulo?: SortOrder
    tipoId?: SortOrder
    descripcion?: SortOrder
    fechaPublicacion?: SortOrder
    urlOficial?: SortOrder
  }

  export type NormaSumOrderByAggregateInput = {
    id?: SortOrder
    tipoId?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NormaScalarRelationFilter = {
    is?: NormaWhereInput
    isNot?: NormaWhereInput
  }

  export type ArticuloCountOrderByAggregateInput = {
    id?: SortOrder
    normaId?: SortOrder
    numero?: SortOrder
    titulo?: SortOrder
    texto?: SortOrder
  }

  export type ArticuloAvgOrderByAggregateInput = {
    id?: SortOrder
    normaId?: SortOrder
  }

  export type ArticuloMaxOrderByAggregateInput = {
    id?: SortOrder
    normaId?: SortOrder
    numero?: SortOrder
    titulo?: SortOrder
    texto?: SortOrder
  }

  export type ArticuloMinOrderByAggregateInput = {
    id?: SortOrder
    normaId?: SortOrder
    numero?: SortOrder
    titulo?: SortOrder
    texto?: SortOrder
  }

  export type ArticuloSumOrderByAggregateInput = {
    id?: SortOrder
    normaId?: SortOrder
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type EstadoCountOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    colorHex?: SortOrder
    orden?: SortOrder
  }

  export type EstadoAvgOrderByAggregateInput = {
    id?: SortOrder
    orden?: SortOrder
  }

  export type EstadoMaxOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    colorHex?: SortOrder
    orden?: SortOrder
  }

  export type EstadoMinOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    colorHex?: SortOrder
    orden?: SortOrder
  }

  export type EstadoSumOrderByAggregateInput = {
    id?: SortOrder
    orden?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type ArticuloScalarRelationFilter = {
    is?: ArticuloWhereInput
    isNot?: ArticuloWhereInput
  }

  export type EstadoNullableScalarRelationFilter = {
    is?: EstadoWhereInput | null
    isNot?: EstadoWhereInput | null
  }

  export type RequisitoClienteCountOrderByAggregateInput = {
    id?: SortOrder
    clienteId?: SortOrder
    articuloId?: SortOrder
    estadoId?: SortOrder
    nombreDocEntregado?: SortOrder
    fechaEntrega?: SortOrder
    evidenciaUrl?: SortOrder
    observaciones?: SortOrder
    actualizadoEn?: SortOrder
  }

  export type RequisitoClienteAvgOrderByAggregateInput = {
    id?: SortOrder
    clienteId?: SortOrder
    articuloId?: SortOrder
    estadoId?: SortOrder
  }

  export type RequisitoClienteMaxOrderByAggregateInput = {
    id?: SortOrder
    clienteId?: SortOrder
    articuloId?: SortOrder
    estadoId?: SortOrder
    nombreDocEntregado?: SortOrder
    fechaEntrega?: SortOrder
    evidenciaUrl?: SortOrder
    observaciones?: SortOrder
    actualizadoEn?: SortOrder
  }

  export type RequisitoClienteMinOrderByAggregateInput = {
    id?: SortOrder
    clienteId?: SortOrder
    articuloId?: SortOrder
    estadoId?: SortOrder
    nombreDocEntregado?: SortOrder
    fechaEntrega?: SortOrder
    evidenciaUrl?: SortOrder
    observaciones?: SortOrder
    actualizadoEn?: SortOrder
  }

  export type RequisitoClienteSumOrderByAggregateInput = {
    id?: SortOrder
    clienteId?: SortOrder
    articuloId?: SortOrder
    estadoId?: SortOrder
  }

  export type RequisitoClienteScalarRelationFilter = {
    is?: RequisitoClienteWhereInput
    isNot?: RequisitoClienteWhereInput
  }

  export type EstadoScalarRelationFilter = {
    is?: EstadoWhereInput
    isNot?: EstadoWhereInput
  }

  export type BitacoraEstadoCountOrderByAggregateInput = {
    id?: SortOrder
    reqClienteId?: SortOrder
    estadoAnterior?: SortOrder
    estadoNuevo?: SortOrder
    usuarioId?: SortOrder
    creadoEn?: SortOrder
  }

  export type BitacoraEstadoAvgOrderByAggregateInput = {
    id?: SortOrder
    reqClienteId?: SortOrder
    estadoAnterior?: SortOrder
    estadoNuevo?: SortOrder
    usuarioId?: SortOrder
  }

  export type BitacoraEstadoMaxOrderByAggregateInput = {
    id?: SortOrder
    reqClienteId?: SortOrder
    estadoAnterior?: SortOrder
    estadoNuevo?: SortOrder
    usuarioId?: SortOrder
    creadoEn?: SortOrder
  }

  export type BitacoraEstadoMinOrderByAggregateInput = {
    id?: SortOrder
    reqClienteId?: SortOrder
    estadoAnterior?: SortOrder
    estadoNuevo?: SortOrder
    usuarioId?: SortOrder
    creadoEn?: SortOrder
  }

  export type BitacoraEstadoSumOrderByAggregateInput = {
    id?: SortOrder
    reqClienteId?: SortOrder
    estadoAnterior?: SortOrder
    estadoNuevo?: SortOrder
    usuarioId?: SortOrder
  }

  export type UsuarioCreateNestedManyWithoutRolInput = {
    create?: XOR<UsuarioCreateWithoutRolInput, UsuarioUncheckedCreateWithoutRolInput> | UsuarioCreateWithoutRolInput[] | UsuarioUncheckedCreateWithoutRolInput[]
    connectOrCreate?: UsuarioCreateOrConnectWithoutRolInput | UsuarioCreateOrConnectWithoutRolInput[]
    createMany?: UsuarioCreateManyRolInputEnvelope
    connect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
  }

  export type UsuarioUncheckedCreateNestedManyWithoutRolInput = {
    create?: XOR<UsuarioCreateWithoutRolInput, UsuarioUncheckedCreateWithoutRolInput> | UsuarioCreateWithoutRolInput[] | UsuarioUncheckedCreateWithoutRolInput[]
    connectOrCreate?: UsuarioCreateOrConnectWithoutRolInput | UsuarioCreateOrConnectWithoutRolInput[]
    createMany?: UsuarioCreateManyRolInputEnvelope
    connect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type UsuarioUpdateManyWithoutRolNestedInput = {
    create?: XOR<UsuarioCreateWithoutRolInput, UsuarioUncheckedCreateWithoutRolInput> | UsuarioCreateWithoutRolInput[] | UsuarioUncheckedCreateWithoutRolInput[]
    connectOrCreate?: UsuarioCreateOrConnectWithoutRolInput | UsuarioCreateOrConnectWithoutRolInput[]
    upsert?: UsuarioUpsertWithWhereUniqueWithoutRolInput | UsuarioUpsertWithWhereUniqueWithoutRolInput[]
    createMany?: UsuarioCreateManyRolInputEnvelope
    set?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    disconnect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    delete?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    connect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    update?: UsuarioUpdateWithWhereUniqueWithoutRolInput | UsuarioUpdateWithWhereUniqueWithoutRolInput[]
    updateMany?: UsuarioUpdateManyWithWhereWithoutRolInput | UsuarioUpdateManyWithWhereWithoutRolInput[]
    deleteMany?: UsuarioScalarWhereInput | UsuarioScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type UsuarioUncheckedUpdateManyWithoutRolNestedInput = {
    create?: XOR<UsuarioCreateWithoutRolInput, UsuarioUncheckedCreateWithoutRolInput> | UsuarioCreateWithoutRolInput[] | UsuarioUncheckedCreateWithoutRolInput[]
    connectOrCreate?: UsuarioCreateOrConnectWithoutRolInput | UsuarioCreateOrConnectWithoutRolInput[]
    upsert?: UsuarioUpsertWithWhereUniqueWithoutRolInput | UsuarioUpsertWithWhereUniqueWithoutRolInput[]
    createMany?: UsuarioCreateManyRolInputEnvelope
    set?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    disconnect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    delete?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    connect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    update?: UsuarioUpdateWithWhereUniqueWithoutRolInput | UsuarioUpdateWithWhereUniqueWithoutRolInput[]
    updateMany?: UsuarioUpdateManyWithWhereWithoutRolInput | UsuarioUpdateManyWithWhereWithoutRolInput[]
    deleteMany?: UsuarioScalarWhereInput | UsuarioScalarWhereInput[]
  }

  export type RolCreateNestedOneWithoutUsuariosInput = {
    create?: XOR<RolCreateWithoutUsuariosInput, RolUncheckedCreateWithoutUsuariosInput>
    connectOrCreate?: RolCreateOrConnectWithoutUsuariosInput
    connect?: RolWhereUniqueInput
  }

  export type RefreshTokenCreateNestedManyWithoutUsuarioInput = {
    create?: XOR<RefreshTokenCreateWithoutUsuarioInput, RefreshTokenUncheckedCreateWithoutUsuarioInput> | RefreshTokenCreateWithoutUsuarioInput[] | RefreshTokenUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: RefreshTokenCreateOrConnectWithoutUsuarioInput | RefreshTokenCreateOrConnectWithoutUsuarioInput[]
    createMany?: RefreshTokenCreateManyUsuarioInputEnvelope
    connect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
  }

  export type UsuarioClienteCreateNestedManyWithoutUsuarioInput = {
    create?: XOR<UsuarioClienteCreateWithoutUsuarioInput, UsuarioClienteUncheckedCreateWithoutUsuarioInput> | UsuarioClienteCreateWithoutUsuarioInput[] | UsuarioClienteUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: UsuarioClienteCreateOrConnectWithoutUsuarioInput | UsuarioClienteCreateOrConnectWithoutUsuarioInput[]
    createMany?: UsuarioClienteCreateManyUsuarioInputEnvelope
    connect?: UsuarioClienteWhereUniqueInput | UsuarioClienteWhereUniqueInput[]
  }

  export type BitacoraEstadoCreateNestedManyWithoutUsuarioInput = {
    create?: XOR<BitacoraEstadoCreateWithoutUsuarioInput, BitacoraEstadoUncheckedCreateWithoutUsuarioInput> | BitacoraEstadoCreateWithoutUsuarioInput[] | BitacoraEstadoUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: BitacoraEstadoCreateOrConnectWithoutUsuarioInput | BitacoraEstadoCreateOrConnectWithoutUsuarioInput[]
    createMany?: BitacoraEstadoCreateManyUsuarioInputEnvelope
    connect?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
  }

  export type RefreshTokenUncheckedCreateNestedManyWithoutUsuarioInput = {
    create?: XOR<RefreshTokenCreateWithoutUsuarioInput, RefreshTokenUncheckedCreateWithoutUsuarioInput> | RefreshTokenCreateWithoutUsuarioInput[] | RefreshTokenUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: RefreshTokenCreateOrConnectWithoutUsuarioInput | RefreshTokenCreateOrConnectWithoutUsuarioInput[]
    createMany?: RefreshTokenCreateManyUsuarioInputEnvelope
    connect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
  }

  export type UsuarioClienteUncheckedCreateNestedManyWithoutUsuarioInput = {
    create?: XOR<UsuarioClienteCreateWithoutUsuarioInput, UsuarioClienteUncheckedCreateWithoutUsuarioInput> | UsuarioClienteCreateWithoutUsuarioInput[] | UsuarioClienteUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: UsuarioClienteCreateOrConnectWithoutUsuarioInput | UsuarioClienteCreateOrConnectWithoutUsuarioInput[]
    createMany?: UsuarioClienteCreateManyUsuarioInputEnvelope
    connect?: UsuarioClienteWhereUniqueInput | UsuarioClienteWhereUniqueInput[]
  }

  export type BitacoraEstadoUncheckedCreateNestedManyWithoutUsuarioInput = {
    create?: XOR<BitacoraEstadoCreateWithoutUsuarioInput, BitacoraEstadoUncheckedCreateWithoutUsuarioInput> | BitacoraEstadoCreateWithoutUsuarioInput[] | BitacoraEstadoUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: BitacoraEstadoCreateOrConnectWithoutUsuarioInput | BitacoraEstadoCreateOrConnectWithoutUsuarioInput[]
    createMany?: BitacoraEstadoCreateManyUsuarioInputEnvelope
    connect?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type RolUpdateOneRequiredWithoutUsuariosNestedInput = {
    create?: XOR<RolCreateWithoutUsuariosInput, RolUncheckedCreateWithoutUsuariosInput>
    connectOrCreate?: RolCreateOrConnectWithoutUsuariosInput
    upsert?: RolUpsertWithoutUsuariosInput
    connect?: RolWhereUniqueInput
    update?: XOR<XOR<RolUpdateToOneWithWhereWithoutUsuariosInput, RolUpdateWithoutUsuariosInput>, RolUncheckedUpdateWithoutUsuariosInput>
  }

  export type RefreshTokenUpdateManyWithoutUsuarioNestedInput = {
    create?: XOR<RefreshTokenCreateWithoutUsuarioInput, RefreshTokenUncheckedCreateWithoutUsuarioInput> | RefreshTokenCreateWithoutUsuarioInput[] | RefreshTokenUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: RefreshTokenCreateOrConnectWithoutUsuarioInput | RefreshTokenCreateOrConnectWithoutUsuarioInput[]
    upsert?: RefreshTokenUpsertWithWhereUniqueWithoutUsuarioInput | RefreshTokenUpsertWithWhereUniqueWithoutUsuarioInput[]
    createMany?: RefreshTokenCreateManyUsuarioInputEnvelope
    set?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    disconnect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    delete?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    connect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    update?: RefreshTokenUpdateWithWhereUniqueWithoutUsuarioInput | RefreshTokenUpdateWithWhereUniqueWithoutUsuarioInput[]
    updateMany?: RefreshTokenUpdateManyWithWhereWithoutUsuarioInput | RefreshTokenUpdateManyWithWhereWithoutUsuarioInput[]
    deleteMany?: RefreshTokenScalarWhereInput | RefreshTokenScalarWhereInput[]
  }

  export type UsuarioClienteUpdateManyWithoutUsuarioNestedInput = {
    create?: XOR<UsuarioClienteCreateWithoutUsuarioInput, UsuarioClienteUncheckedCreateWithoutUsuarioInput> | UsuarioClienteCreateWithoutUsuarioInput[] | UsuarioClienteUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: UsuarioClienteCreateOrConnectWithoutUsuarioInput | UsuarioClienteCreateOrConnectWithoutUsuarioInput[]
    upsert?: UsuarioClienteUpsertWithWhereUniqueWithoutUsuarioInput | UsuarioClienteUpsertWithWhereUniqueWithoutUsuarioInput[]
    createMany?: UsuarioClienteCreateManyUsuarioInputEnvelope
    set?: UsuarioClienteWhereUniqueInput | UsuarioClienteWhereUniqueInput[]
    disconnect?: UsuarioClienteWhereUniqueInput | UsuarioClienteWhereUniqueInput[]
    delete?: UsuarioClienteWhereUniqueInput | UsuarioClienteWhereUniqueInput[]
    connect?: UsuarioClienteWhereUniqueInput | UsuarioClienteWhereUniqueInput[]
    update?: UsuarioClienteUpdateWithWhereUniqueWithoutUsuarioInput | UsuarioClienteUpdateWithWhereUniqueWithoutUsuarioInput[]
    updateMany?: UsuarioClienteUpdateManyWithWhereWithoutUsuarioInput | UsuarioClienteUpdateManyWithWhereWithoutUsuarioInput[]
    deleteMany?: UsuarioClienteScalarWhereInput | UsuarioClienteScalarWhereInput[]
  }

  export type BitacoraEstadoUpdateManyWithoutUsuarioNestedInput = {
    create?: XOR<BitacoraEstadoCreateWithoutUsuarioInput, BitacoraEstadoUncheckedCreateWithoutUsuarioInput> | BitacoraEstadoCreateWithoutUsuarioInput[] | BitacoraEstadoUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: BitacoraEstadoCreateOrConnectWithoutUsuarioInput | BitacoraEstadoCreateOrConnectWithoutUsuarioInput[]
    upsert?: BitacoraEstadoUpsertWithWhereUniqueWithoutUsuarioInput | BitacoraEstadoUpsertWithWhereUniqueWithoutUsuarioInput[]
    createMany?: BitacoraEstadoCreateManyUsuarioInputEnvelope
    set?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
    disconnect?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
    delete?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
    connect?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
    update?: BitacoraEstadoUpdateWithWhereUniqueWithoutUsuarioInput | BitacoraEstadoUpdateWithWhereUniqueWithoutUsuarioInput[]
    updateMany?: BitacoraEstadoUpdateManyWithWhereWithoutUsuarioInput | BitacoraEstadoUpdateManyWithWhereWithoutUsuarioInput[]
    deleteMany?: BitacoraEstadoScalarWhereInput | BitacoraEstadoScalarWhereInput[]
  }

  export type RefreshTokenUncheckedUpdateManyWithoutUsuarioNestedInput = {
    create?: XOR<RefreshTokenCreateWithoutUsuarioInput, RefreshTokenUncheckedCreateWithoutUsuarioInput> | RefreshTokenCreateWithoutUsuarioInput[] | RefreshTokenUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: RefreshTokenCreateOrConnectWithoutUsuarioInput | RefreshTokenCreateOrConnectWithoutUsuarioInput[]
    upsert?: RefreshTokenUpsertWithWhereUniqueWithoutUsuarioInput | RefreshTokenUpsertWithWhereUniqueWithoutUsuarioInput[]
    createMany?: RefreshTokenCreateManyUsuarioInputEnvelope
    set?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    disconnect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    delete?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    connect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    update?: RefreshTokenUpdateWithWhereUniqueWithoutUsuarioInput | RefreshTokenUpdateWithWhereUniqueWithoutUsuarioInput[]
    updateMany?: RefreshTokenUpdateManyWithWhereWithoutUsuarioInput | RefreshTokenUpdateManyWithWhereWithoutUsuarioInput[]
    deleteMany?: RefreshTokenScalarWhereInput | RefreshTokenScalarWhereInput[]
  }

  export type UsuarioClienteUncheckedUpdateManyWithoutUsuarioNestedInput = {
    create?: XOR<UsuarioClienteCreateWithoutUsuarioInput, UsuarioClienteUncheckedCreateWithoutUsuarioInput> | UsuarioClienteCreateWithoutUsuarioInput[] | UsuarioClienteUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: UsuarioClienteCreateOrConnectWithoutUsuarioInput | UsuarioClienteCreateOrConnectWithoutUsuarioInput[]
    upsert?: UsuarioClienteUpsertWithWhereUniqueWithoutUsuarioInput | UsuarioClienteUpsertWithWhereUniqueWithoutUsuarioInput[]
    createMany?: UsuarioClienteCreateManyUsuarioInputEnvelope
    set?: UsuarioClienteWhereUniqueInput | UsuarioClienteWhereUniqueInput[]
    disconnect?: UsuarioClienteWhereUniqueInput | UsuarioClienteWhereUniqueInput[]
    delete?: UsuarioClienteWhereUniqueInput | UsuarioClienteWhereUniqueInput[]
    connect?: UsuarioClienteWhereUniqueInput | UsuarioClienteWhereUniqueInput[]
    update?: UsuarioClienteUpdateWithWhereUniqueWithoutUsuarioInput | UsuarioClienteUpdateWithWhereUniqueWithoutUsuarioInput[]
    updateMany?: UsuarioClienteUpdateManyWithWhereWithoutUsuarioInput | UsuarioClienteUpdateManyWithWhereWithoutUsuarioInput[]
    deleteMany?: UsuarioClienteScalarWhereInput | UsuarioClienteScalarWhereInput[]
  }

  export type BitacoraEstadoUncheckedUpdateManyWithoutUsuarioNestedInput = {
    create?: XOR<BitacoraEstadoCreateWithoutUsuarioInput, BitacoraEstadoUncheckedCreateWithoutUsuarioInput> | BitacoraEstadoCreateWithoutUsuarioInput[] | BitacoraEstadoUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: BitacoraEstadoCreateOrConnectWithoutUsuarioInput | BitacoraEstadoCreateOrConnectWithoutUsuarioInput[]
    upsert?: BitacoraEstadoUpsertWithWhereUniqueWithoutUsuarioInput | BitacoraEstadoUpsertWithWhereUniqueWithoutUsuarioInput[]
    createMany?: BitacoraEstadoCreateManyUsuarioInputEnvelope
    set?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
    disconnect?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
    delete?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
    connect?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
    update?: BitacoraEstadoUpdateWithWhereUniqueWithoutUsuarioInput | BitacoraEstadoUpdateWithWhereUniqueWithoutUsuarioInput[]
    updateMany?: BitacoraEstadoUpdateManyWithWhereWithoutUsuarioInput | BitacoraEstadoUpdateManyWithWhereWithoutUsuarioInput[]
    deleteMany?: BitacoraEstadoScalarWhereInput | BitacoraEstadoScalarWhereInput[]
  }

  export type UsuarioCreateNestedOneWithoutTokensInput = {
    create?: XOR<UsuarioCreateWithoutTokensInput, UsuarioUncheckedCreateWithoutTokensInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutTokensInput
    connect?: UsuarioWhereUniqueInput
  }

  export type UsuarioUpdateOneRequiredWithoutTokensNestedInput = {
    create?: XOR<UsuarioCreateWithoutTokensInput, UsuarioUncheckedCreateWithoutTokensInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutTokensInput
    upsert?: UsuarioUpsertWithoutTokensInput
    connect?: UsuarioWhereUniqueInput
    update?: XOR<XOR<UsuarioUpdateToOneWithWhereWithoutTokensInput, UsuarioUpdateWithoutTokensInput>, UsuarioUncheckedUpdateWithoutTokensInput>
  }

  export type UsuarioClienteCreateNestedManyWithoutClienteInput = {
    create?: XOR<UsuarioClienteCreateWithoutClienteInput, UsuarioClienteUncheckedCreateWithoutClienteInput> | UsuarioClienteCreateWithoutClienteInput[] | UsuarioClienteUncheckedCreateWithoutClienteInput[]
    connectOrCreate?: UsuarioClienteCreateOrConnectWithoutClienteInput | UsuarioClienteCreateOrConnectWithoutClienteInput[]
    createMany?: UsuarioClienteCreateManyClienteInputEnvelope
    connect?: UsuarioClienteWhereUniqueInput | UsuarioClienteWhereUniqueInput[]
  }

  export type RequisitoClienteCreateNestedManyWithoutClienteInput = {
    create?: XOR<RequisitoClienteCreateWithoutClienteInput, RequisitoClienteUncheckedCreateWithoutClienteInput> | RequisitoClienteCreateWithoutClienteInput[] | RequisitoClienteUncheckedCreateWithoutClienteInput[]
    connectOrCreate?: RequisitoClienteCreateOrConnectWithoutClienteInput | RequisitoClienteCreateOrConnectWithoutClienteInput[]
    createMany?: RequisitoClienteCreateManyClienteInputEnvelope
    connect?: RequisitoClienteWhereUniqueInput | RequisitoClienteWhereUniqueInput[]
  }

  export type UsuarioClienteUncheckedCreateNestedManyWithoutClienteInput = {
    create?: XOR<UsuarioClienteCreateWithoutClienteInput, UsuarioClienteUncheckedCreateWithoutClienteInput> | UsuarioClienteCreateWithoutClienteInput[] | UsuarioClienteUncheckedCreateWithoutClienteInput[]
    connectOrCreate?: UsuarioClienteCreateOrConnectWithoutClienteInput | UsuarioClienteCreateOrConnectWithoutClienteInput[]
    createMany?: UsuarioClienteCreateManyClienteInputEnvelope
    connect?: UsuarioClienteWhereUniqueInput | UsuarioClienteWhereUniqueInput[]
  }

  export type RequisitoClienteUncheckedCreateNestedManyWithoutClienteInput = {
    create?: XOR<RequisitoClienteCreateWithoutClienteInput, RequisitoClienteUncheckedCreateWithoutClienteInput> | RequisitoClienteCreateWithoutClienteInput[] | RequisitoClienteUncheckedCreateWithoutClienteInput[]
    connectOrCreate?: RequisitoClienteCreateOrConnectWithoutClienteInput | RequisitoClienteCreateOrConnectWithoutClienteInput[]
    createMany?: RequisitoClienteCreateManyClienteInputEnvelope
    connect?: RequisitoClienteWhereUniqueInput | RequisitoClienteWhereUniqueInput[]
  }

  export type UsuarioClienteUpdateManyWithoutClienteNestedInput = {
    create?: XOR<UsuarioClienteCreateWithoutClienteInput, UsuarioClienteUncheckedCreateWithoutClienteInput> | UsuarioClienteCreateWithoutClienteInput[] | UsuarioClienteUncheckedCreateWithoutClienteInput[]
    connectOrCreate?: UsuarioClienteCreateOrConnectWithoutClienteInput | UsuarioClienteCreateOrConnectWithoutClienteInput[]
    upsert?: UsuarioClienteUpsertWithWhereUniqueWithoutClienteInput | UsuarioClienteUpsertWithWhereUniqueWithoutClienteInput[]
    createMany?: UsuarioClienteCreateManyClienteInputEnvelope
    set?: UsuarioClienteWhereUniqueInput | UsuarioClienteWhereUniqueInput[]
    disconnect?: UsuarioClienteWhereUniqueInput | UsuarioClienteWhereUniqueInput[]
    delete?: UsuarioClienteWhereUniqueInput | UsuarioClienteWhereUniqueInput[]
    connect?: UsuarioClienteWhereUniqueInput | UsuarioClienteWhereUniqueInput[]
    update?: UsuarioClienteUpdateWithWhereUniqueWithoutClienteInput | UsuarioClienteUpdateWithWhereUniqueWithoutClienteInput[]
    updateMany?: UsuarioClienteUpdateManyWithWhereWithoutClienteInput | UsuarioClienteUpdateManyWithWhereWithoutClienteInput[]
    deleteMany?: UsuarioClienteScalarWhereInput | UsuarioClienteScalarWhereInput[]
  }

  export type RequisitoClienteUpdateManyWithoutClienteNestedInput = {
    create?: XOR<RequisitoClienteCreateWithoutClienteInput, RequisitoClienteUncheckedCreateWithoutClienteInput> | RequisitoClienteCreateWithoutClienteInput[] | RequisitoClienteUncheckedCreateWithoutClienteInput[]
    connectOrCreate?: RequisitoClienteCreateOrConnectWithoutClienteInput | RequisitoClienteCreateOrConnectWithoutClienteInput[]
    upsert?: RequisitoClienteUpsertWithWhereUniqueWithoutClienteInput | RequisitoClienteUpsertWithWhereUniqueWithoutClienteInput[]
    createMany?: RequisitoClienteCreateManyClienteInputEnvelope
    set?: RequisitoClienteWhereUniqueInput | RequisitoClienteWhereUniqueInput[]
    disconnect?: RequisitoClienteWhereUniqueInput | RequisitoClienteWhereUniqueInput[]
    delete?: RequisitoClienteWhereUniqueInput | RequisitoClienteWhereUniqueInput[]
    connect?: RequisitoClienteWhereUniqueInput | RequisitoClienteWhereUniqueInput[]
    update?: RequisitoClienteUpdateWithWhereUniqueWithoutClienteInput | RequisitoClienteUpdateWithWhereUniqueWithoutClienteInput[]
    updateMany?: RequisitoClienteUpdateManyWithWhereWithoutClienteInput | RequisitoClienteUpdateManyWithWhereWithoutClienteInput[]
    deleteMany?: RequisitoClienteScalarWhereInput | RequisitoClienteScalarWhereInput[]
  }

  export type UsuarioClienteUncheckedUpdateManyWithoutClienteNestedInput = {
    create?: XOR<UsuarioClienteCreateWithoutClienteInput, UsuarioClienteUncheckedCreateWithoutClienteInput> | UsuarioClienteCreateWithoutClienteInput[] | UsuarioClienteUncheckedCreateWithoutClienteInput[]
    connectOrCreate?: UsuarioClienteCreateOrConnectWithoutClienteInput | UsuarioClienteCreateOrConnectWithoutClienteInput[]
    upsert?: UsuarioClienteUpsertWithWhereUniqueWithoutClienteInput | UsuarioClienteUpsertWithWhereUniqueWithoutClienteInput[]
    createMany?: UsuarioClienteCreateManyClienteInputEnvelope
    set?: UsuarioClienteWhereUniqueInput | UsuarioClienteWhereUniqueInput[]
    disconnect?: UsuarioClienteWhereUniqueInput | UsuarioClienteWhereUniqueInput[]
    delete?: UsuarioClienteWhereUniqueInput | UsuarioClienteWhereUniqueInput[]
    connect?: UsuarioClienteWhereUniqueInput | UsuarioClienteWhereUniqueInput[]
    update?: UsuarioClienteUpdateWithWhereUniqueWithoutClienteInput | UsuarioClienteUpdateWithWhereUniqueWithoutClienteInput[]
    updateMany?: UsuarioClienteUpdateManyWithWhereWithoutClienteInput | UsuarioClienteUpdateManyWithWhereWithoutClienteInput[]
    deleteMany?: UsuarioClienteScalarWhereInput | UsuarioClienteScalarWhereInput[]
  }

  export type RequisitoClienteUncheckedUpdateManyWithoutClienteNestedInput = {
    create?: XOR<RequisitoClienteCreateWithoutClienteInput, RequisitoClienteUncheckedCreateWithoutClienteInput> | RequisitoClienteCreateWithoutClienteInput[] | RequisitoClienteUncheckedCreateWithoutClienteInput[]
    connectOrCreate?: RequisitoClienteCreateOrConnectWithoutClienteInput | RequisitoClienteCreateOrConnectWithoutClienteInput[]
    upsert?: RequisitoClienteUpsertWithWhereUniqueWithoutClienteInput | RequisitoClienteUpsertWithWhereUniqueWithoutClienteInput[]
    createMany?: RequisitoClienteCreateManyClienteInputEnvelope
    set?: RequisitoClienteWhereUniqueInput | RequisitoClienteWhereUniqueInput[]
    disconnect?: RequisitoClienteWhereUniqueInput | RequisitoClienteWhereUniqueInput[]
    delete?: RequisitoClienteWhereUniqueInput | RequisitoClienteWhereUniqueInput[]
    connect?: RequisitoClienteWhereUniqueInput | RequisitoClienteWhereUniqueInput[]
    update?: RequisitoClienteUpdateWithWhereUniqueWithoutClienteInput | RequisitoClienteUpdateWithWhereUniqueWithoutClienteInput[]
    updateMany?: RequisitoClienteUpdateManyWithWhereWithoutClienteInput | RequisitoClienteUpdateManyWithWhereWithoutClienteInput[]
    deleteMany?: RequisitoClienteScalarWhereInput | RequisitoClienteScalarWhereInput[]
  }

  export type UsuarioCreateNestedOneWithoutClientesInput = {
    create?: XOR<UsuarioCreateWithoutClientesInput, UsuarioUncheckedCreateWithoutClientesInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutClientesInput
    connect?: UsuarioWhereUniqueInput
  }

  export type ClienteCreateNestedOneWithoutUsuariosInput = {
    create?: XOR<ClienteCreateWithoutUsuariosInput, ClienteUncheckedCreateWithoutUsuariosInput>
    connectOrCreate?: ClienteCreateOrConnectWithoutUsuariosInput
    connect?: ClienteWhereUniqueInput
  }

  export type UsuarioUpdateOneRequiredWithoutClientesNestedInput = {
    create?: XOR<UsuarioCreateWithoutClientesInput, UsuarioUncheckedCreateWithoutClientesInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutClientesInput
    upsert?: UsuarioUpsertWithoutClientesInput
    connect?: UsuarioWhereUniqueInput
    update?: XOR<XOR<UsuarioUpdateToOneWithWhereWithoutClientesInput, UsuarioUpdateWithoutClientesInput>, UsuarioUncheckedUpdateWithoutClientesInput>
  }

  export type ClienteUpdateOneRequiredWithoutUsuariosNestedInput = {
    create?: XOR<ClienteCreateWithoutUsuariosInput, ClienteUncheckedCreateWithoutUsuariosInput>
    connectOrCreate?: ClienteCreateOrConnectWithoutUsuariosInput
    upsert?: ClienteUpsertWithoutUsuariosInput
    connect?: ClienteWhereUniqueInput
    update?: XOR<XOR<ClienteUpdateToOneWithWhereWithoutUsuariosInput, ClienteUpdateWithoutUsuariosInput>, ClienteUncheckedUpdateWithoutUsuariosInput>
  }

  export type NormaCreateNestedManyWithoutTipoInput = {
    create?: XOR<NormaCreateWithoutTipoInput, NormaUncheckedCreateWithoutTipoInput> | NormaCreateWithoutTipoInput[] | NormaUncheckedCreateWithoutTipoInput[]
    connectOrCreate?: NormaCreateOrConnectWithoutTipoInput | NormaCreateOrConnectWithoutTipoInput[]
    createMany?: NormaCreateManyTipoInputEnvelope
    connect?: NormaWhereUniqueInput | NormaWhereUniqueInput[]
  }

  export type NormaUncheckedCreateNestedManyWithoutTipoInput = {
    create?: XOR<NormaCreateWithoutTipoInput, NormaUncheckedCreateWithoutTipoInput> | NormaCreateWithoutTipoInput[] | NormaUncheckedCreateWithoutTipoInput[]
    connectOrCreate?: NormaCreateOrConnectWithoutTipoInput | NormaCreateOrConnectWithoutTipoInput[]
    createMany?: NormaCreateManyTipoInputEnvelope
    connect?: NormaWhereUniqueInput | NormaWhereUniqueInput[]
  }

  export type NormaUpdateManyWithoutTipoNestedInput = {
    create?: XOR<NormaCreateWithoutTipoInput, NormaUncheckedCreateWithoutTipoInput> | NormaCreateWithoutTipoInput[] | NormaUncheckedCreateWithoutTipoInput[]
    connectOrCreate?: NormaCreateOrConnectWithoutTipoInput | NormaCreateOrConnectWithoutTipoInput[]
    upsert?: NormaUpsertWithWhereUniqueWithoutTipoInput | NormaUpsertWithWhereUniqueWithoutTipoInput[]
    createMany?: NormaCreateManyTipoInputEnvelope
    set?: NormaWhereUniqueInput | NormaWhereUniqueInput[]
    disconnect?: NormaWhereUniqueInput | NormaWhereUniqueInput[]
    delete?: NormaWhereUniqueInput | NormaWhereUniqueInput[]
    connect?: NormaWhereUniqueInput | NormaWhereUniqueInput[]
    update?: NormaUpdateWithWhereUniqueWithoutTipoInput | NormaUpdateWithWhereUniqueWithoutTipoInput[]
    updateMany?: NormaUpdateManyWithWhereWithoutTipoInput | NormaUpdateManyWithWhereWithoutTipoInput[]
    deleteMany?: NormaScalarWhereInput | NormaScalarWhereInput[]
  }

  export type NormaUncheckedUpdateManyWithoutTipoNestedInput = {
    create?: XOR<NormaCreateWithoutTipoInput, NormaUncheckedCreateWithoutTipoInput> | NormaCreateWithoutTipoInput[] | NormaUncheckedCreateWithoutTipoInput[]
    connectOrCreate?: NormaCreateOrConnectWithoutTipoInput | NormaCreateOrConnectWithoutTipoInput[]
    upsert?: NormaUpsertWithWhereUniqueWithoutTipoInput | NormaUpsertWithWhereUniqueWithoutTipoInput[]
    createMany?: NormaCreateManyTipoInputEnvelope
    set?: NormaWhereUniqueInput | NormaWhereUniqueInput[]
    disconnect?: NormaWhereUniqueInput | NormaWhereUniqueInput[]
    delete?: NormaWhereUniqueInput | NormaWhereUniqueInput[]
    connect?: NormaWhereUniqueInput | NormaWhereUniqueInput[]
    update?: NormaUpdateWithWhereUniqueWithoutTipoInput | NormaUpdateWithWhereUniqueWithoutTipoInput[]
    updateMany?: NormaUpdateManyWithWhereWithoutTipoInput | NormaUpdateManyWithWhereWithoutTipoInput[]
    deleteMany?: NormaScalarWhereInput | NormaScalarWhereInput[]
  }

  export type TipoRequisitoCreateNestedOneWithoutNormasInput = {
    create?: XOR<TipoRequisitoCreateWithoutNormasInput, TipoRequisitoUncheckedCreateWithoutNormasInput>
    connectOrCreate?: TipoRequisitoCreateOrConnectWithoutNormasInput
    connect?: TipoRequisitoWhereUniqueInput
  }

  export type ArticuloCreateNestedManyWithoutNormaInput = {
    create?: XOR<ArticuloCreateWithoutNormaInput, ArticuloUncheckedCreateWithoutNormaInput> | ArticuloCreateWithoutNormaInput[] | ArticuloUncheckedCreateWithoutNormaInput[]
    connectOrCreate?: ArticuloCreateOrConnectWithoutNormaInput | ArticuloCreateOrConnectWithoutNormaInput[]
    createMany?: ArticuloCreateManyNormaInputEnvelope
    connect?: ArticuloWhereUniqueInput | ArticuloWhereUniqueInput[]
  }

  export type ArticuloUncheckedCreateNestedManyWithoutNormaInput = {
    create?: XOR<ArticuloCreateWithoutNormaInput, ArticuloUncheckedCreateWithoutNormaInput> | ArticuloCreateWithoutNormaInput[] | ArticuloUncheckedCreateWithoutNormaInput[]
    connectOrCreate?: ArticuloCreateOrConnectWithoutNormaInput | ArticuloCreateOrConnectWithoutNormaInput[]
    createMany?: ArticuloCreateManyNormaInputEnvelope
    connect?: ArticuloWhereUniqueInput | ArticuloWhereUniqueInput[]
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type TipoRequisitoUpdateOneRequiredWithoutNormasNestedInput = {
    create?: XOR<TipoRequisitoCreateWithoutNormasInput, TipoRequisitoUncheckedCreateWithoutNormasInput>
    connectOrCreate?: TipoRequisitoCreateOrConnectWithoutNormasInput
    upsert?: TipoRequisitoUpsertWithoutNormasInput
    connect?: TipoRequisitoWhereUniqueInput
    update?: XOR<XOR<TipoRequisitoUpdateToOneWithWhereWithoutNormasInput, TipoRequisitoUpdateWithoutNormasInput>, TipoRequisitoUncheckedUpdateWithoutNormasInput>
  }

  export type ArticuloUpdateManyWithoutNormaNestedInput = {
    create?: XOR<ArticuloCreateWithoutNormaInput, ArticuloUncheckedCreateWithoutNormaInput> | ArticuloCreateWithoutNormaInput[] | ArticuloUncheckedCreateWithoutNormaInput[]
    connectOrCreate?: ArticuloCreateOrConnectWithoutNormaInput | ArticuloCreateOrConnectWithoutNormaInput[]
    upsert?: ArticuloUpsertWithWhereUniqueWithoutNormaInput | ArticuloUpsertWithWhereUniqueWithoutNormaInput[]
    createMany?: ArticuloCreateManyNormaInputEnvelope
    set?: ArticuloWhereUniqueInput | ArticuloWhereUniqueInput[]
    disconnect?: ArticuloWhereUniqueInput | ArticuloWhereUniqueInput[]
    delete?: ArticuloWhereUniqueInput | ArticuloWhereUniqueInput[]
    connect?: ArticuloWhereUniqueInput | ArticuloWhereUniqueInput[]
    update?: ArticuloUpdateWithWhereUniqueWithoutNormaInput | ArticuloUpdateWithWhereUniqueWithoutNormaInput[]
    updateMany?: ArticuloUpdateManyWithWhereWithoutNormaInput | ArticuloUpdateManyWithWhereWithoutNormaInput[]
    deleteMany?: ArticuloScalarWhereInput | ArticuloScalarWhereInput[]
  }

  export type ArticuloUncheckedUpdateManyWithoutNormaNestedInput = {
    create?: XOR<ArticuloCreateWithoutNormaInput, ArticuloUncheckedCreateWithoutNormaInput> | ArticuloCreateWithoutNormaInput[] | ArticuloUncheckedCreateWithoutNormaInput[]
    connectOrCreate?: ArticuloCreateOrConnectWithoutNormaInput | ArticuloCreateOrConnectWithoutNormaInput[]
    upsert?: ArticuloUpsertWithWhereUniqueWithoutNormaInput | ArticuloUpsertWithWhereUniqueWithoutNormaInput[]
    createMany?: ArticuloCreateManyNormaInputEnvelope
    set?: ArticuloWhereUniqueInput | ArticuloWhereUniqueInput[]
    disconnect?: ArticuloWhereUniqueInput | ArticuloWhereUniqueInput[]
    delete?: ArticuloWhereUniqueInput | ArticuloWhereUniqueInput[]
    connect?: ArticuloWhereUniqueInput | ArticuloWhereUniqueInput[]
    update?: ArticuloUpdateWithWhereUniqueWithoutNormaInput | ArticuloUpdateWithWhereUniqueWithoutNormaInput[]
    updateMany?: ArticuloUpdateManyWithWhereWithoutNormaInput | ArticuloUpdateManyWithWhereWithoutNormaInput[]
    deleteMany?: ArticuloScalarWhereInput | ArticuloScalarWhereInput[]
  }

  export type NormaCreateNestedOneWithoutArticulosInput = {
    create?: XOR<NormaCreateWithoutArticulosInput, NormaUncheckedCreateWithoutArticulosInput>
    connectOrCreate?: NormaCreateOrConnectWithoutArticulosInput
    connect?: NormaWhereUniqueInput
  }

  export type RequisitoClienteCreateNestedManyWithoutArticuloInput = {
    create?: XOR<RequisitoClienteCreateWithoutArticuloInput, RequisitoClienteUncheckedCreateWithoutArticuloInput> | RequisitoClienteCreateWithoutArticuloInput[] | RequisitoClienteUncheckedCreateWithoutArticuloInput[]
    connectOrCreate?: RequisitoClienteCreateOrConnectWithoutArticuloInput | RequisitoClienteCreateOrConnectWithoutArticuloInput[]
    createMany?: RequisitoClienteCreateManyArticuloInputEnvelope
    connect?: RequisitoClienteWhereUniqueInput | RequisitoClienteWhereUniqueInput[]
  }

  export type RequisitoClienteUncheckedCreateNestedManyWithoutArticuloInput = {
    create?: XOR<RequisitoClienteCreateWithoutArticuloInput, RequisitoClienteUncheckedCreateWithoutArticuloInput> | RequisitoClienteCreateWithoutArticuloInput[] | RequisitoClienteUncheckedCreateWithoutArticuloInput[]
    connectOrCreate?: RequisitoClienteCreateOrConnectWithoutArticuloInput | RequisitoClienteCreateOrConnectWithoutArticuloInput[]
    createMany?: RequisitoClienteCreateManyArticuloInputEnvelope
    connect?: RequisitoClienteWhereUniqueInput | RequisitoClienteWhereUniqueInput[]
  }

  export type NormaUpdateOneRequiredWithoutArticulosNestedInput = {
    create?: XOR<NormaCreateWithoutArticulosInput, NormaUncheckedCreateWithoutArticulosInput>
    connectOrCreate?: NormaCreateOrConnectWithoutArticulosInput
    upsert?: NormaUpsertWithoutArticulosInput
    connect?: NormaWhereUniqueInput
    update?: XOR<XOR<NormaUpdateToOneWithWhereWithoutArticulosInput, NormaUpdateWithoutArticulosInput>, NormaUncheckedUpdateWithoutArticulosInput>
  }

  export type RequisitoClienteUpdateManyWithoutArticuloNestedInput = {
    create?: XOR<RequisitoClienteCreateWithoutArticuloInput, RequisitoClienteUncheckedCreateWithoutArticuloInput> | RequisitoClienteCreateWithoutArticuloInput[] | RequisitoClienteUncheckedCreateWithoutArticuloInput[]
    connectOrCreate?: RequisitoClienteCreateOrConnectWithoutArticuloInput | RequisitoClienteCreateOrConnectWithoutArticuloInput[]
    upsert?: RequisitoClienteUpsertWithWhereUniqueWithoutArticuloInput | RequisitoClienteUpsertWithWhereUniqueWithoutArticuloInput[]
    createMany?: RequisitoClienteCreateManyArticuloInputEnvelope
    set?: RequisitoClienteWhereUniqueInput | RequisitoClienteWhereUniqueInput[]
    disconnect?: RequisitoClienteWhereUniqueInput | RequisitoClienteWhereUniqueInput[]
    delete?: RequisitoClienteWhereUniqueInput | RequisitoClienteWhereUniqueInput[]
    connect?: RequisitoClienteWhereUniqueInput | RequisitoClienteWhereUniqueInput[]
    update?: RequisitoClienteUpdateWithWhereUniqueWithoutArticuloInput | RequisitoClienteUpdateWithWhereUniqueWithoutArticuloInput[]
    updateMany?: RequisitoClienteUpdateManyWithWhereWithoutArticuloInput | RequisitoClienteUpdateManyWithWhereWithoutArticuloInput[]
    deleteMany?: RequisitoClienteScalarWhereInput | RequisitoClienteScalarWhereInput[]
  }

  export type RequisitoClienteUncheckedUpdateManyWithoutArticuloNestedInput = {
    create?: XOR<RequisitoClienteCreateWithoutArticuloInput, RequisitoClienteUncheckedCreateWithoutArticuloInput> | RequisitoClienteCreateWithoutArticuloInput[] | RequisitoClienteUncheckedCreateWithoutArticuloInput[]
    connectOrCreate?: RequisitoClienteCreateOrConnectWithoutArticuloInput | RequisitoClienteCreateOrConnectWithoutArticuloInput[]
    upsert?: RequisitoClienteUpsertWithWhereUniqueWithoutArticuloInput | RequisitoClienteUpsertWithWhereUniqueWithoutArticuloInput[]
    createMany?: RequisitoClienteCreateManyArticuloInputEnvelope
    set?: RequisitoClienteWhereUniqueInput | RequisitoClienteWhereUniqueInput[]
    disconnect?: RequisitoClienteWhereUniqueInput | RequisitoClienteWhereUniqueInput[]
    delete?: RequisitoClienteWhereUniqueInput | RequisitoClienteWhereUniqueInput[]
    connect?: RequisitoClienteWhereUniqueInput | RequisitoClienteWhereUniqueInput[]
    update?: RequisitoClienteUpdateWithWhereUniqueWithoutArticuloInput | RequisitoClienteUpdateWithWhereUniqueWithoutArticuloInput[]
    updateMany?: RequisitoClienteUpdateManyWithWhereWithoutArticuloInput | RequisitoClienteUpdateManyWithWhereWithoutArticuloInput[]
    deleteMany?: RequisitoClienteScalarWhereInput | RequisitoClienteScalarWhereInput[]
  }

  export type RequisitoClienteCreateNestedManyWithoutEstadoInput = {
    create?: XOR<RequisitoClienteCreateWithoutEstadoInput, RequisitoClienteUncheckedCreateWithoutEstadoInput> | RequisitoClienteCreateWithoutEstadoInput[] | RequisitoClienteUncheckedCreateWithoutEstadoInput[]
    connectOrCreate?: RequisitoClienteCreateOrConnectWithoutEstadoInput | RequisitoClienteCreateOrConnectWithoutEstadoInput[]
    createMany?: RequisitoClienteCreateManyEstadoInputEnvelope
    connect?: RequisitoClienteWhereUniqueInput | RequisitoClienteWhereUniqueInput[]
  }

  export type BitacoraEstadoCreateNestedManyWithoutAnteriorInput = {
    create?: XOR<BitacoraEstadoCreateWithoutAnteriorInput, BitacoraEstadoUncheckedCreateWithoutAnteriorInput> | BitacoraEstadoCreateWithoutAnteriorInput[] | BitacoraEstadoUncheckedCreateWithoutAnteriorInput[]
    connectOrCreate?: BitacoraEstadoCreateOrConnectWithoutAnteriorInput | BitacoraEstadoCreateOrConnectWithoutAnteriorInput[]
    createMany?: BitacoraEstadoCreateManyAnteriorInputEnvelope
    connect?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
  }

  export type BitacoraEstadoCreateNestedManyWithoutNuevoInput = {
    create?: XOR<BitacoraEstadoCreateWithoutNuevoInput, BitacoraEstadoUncheckedCreateWithoutNuevoInput> | BitacoraEstadoCreateWithoutNuevoInput[] | BitacoraEstadoUncheckedCreateWithoutNuevoInput[]
    connectOrCreate?: BitacoraEstadoCreateOrConnectWithoutNuevoInput | BitacoraEstadoCreateOrConnectWithoutNuevoInput[]
    createMany?: BitacoraEstadoCreateManyNuevoInputEnvelope
    connect?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
  }

  export type RequisitoClienteUncheckedCreateNestedManyWithoutEstadoInput = {
    create?: XOR<RequisitoClienteCreateWithoutEstadoInput, RequisitoClienteUncheckedCreateWithoutEstadoInput> | RequisitoClienteCreateWithoutEstadoInput[] | RequisitoClienteUncheckedCreateWithoutEstadoInput[]
    connectOrCreate?: RequisitoClienteCreateOrConnectWithoutEstadoInput | RequisitoClienteCreateOrConnectWithoutEstadoInput[]
    createMany?: RequisitoClienteCreateManyEstadoInputEnvelope
    connect?: RequisitoClienteWhereUniqueInput | RequisitoClienteWhereUniqueInput[]
  }

  export type BitacoraEstadoUncheckedCreateNestedManyWithoutAnteriorInput = {
    create?: XOR<BitacoraEstadoCreateWithoutAnteriorInput, BitacoraEstadoUncheckedCreateWithoutAnteriorInput> | BitacoraEstadoCreateWithoutAnteriorInput[] | BitacoraEstadoUncheckedCreateWithoutAnteriorInput[]
    connectOrCreate?: BitacoraEstadoCreateOrConnectWithoutAnteriorInput | BitacoraEstadoCreateOrConnectWithoutAnteriorInput[]
    createMany?: BitacoraEstadoCreateManyAnteriorInputEnvelope
    connect?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
  }

  export type BitacoraEstadoUncheckedCreateNestedManyWithoutNuevoInput = {
    create?: XOR<BitacoraEstadoCreateWithoutNuevoInput, BitacoraEstadoUncheckedCreateWithoutNuevoInput> | BitacoraEstadoCreateWithoutNuevoInput[] | BitacoraEstadoUncheckedCreateWithoutNuevoInput[]
    connectOrCreate?: BitacoraEstadoCreateOrConnectWithoutNuevoInput | BitacoraEstadoCreateOrConnectWithoutNuevoInput[]
    createMany?: BitacoraEstadoCreateManyNuevoInputEnvelope
    connect?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type RequisitoClienteUpdateManyWithoutEstadoNestedInput = {
    create?: XOR<RequisitoClienteCreateWithoutEstadoInput, RequisitoClienteUncheckedCreateWithoutEstadoInput> | RequisitoClienteCreateWithoutEstadoInput[] | RequisitoClienteUncheckedCreateWithoutEstadoInput[]
    connectOrCreate?: RequisitoClienteCreateOrConnectWithoutEstadoInput | RequisitoClienteCreateOrConnectWithoutEstadoInput[]
    upsert?: RequisitoClienteUpsertWithWhereUniqueWithoutEstadoInput | RequisitoClienteUpsertWithWhereUniqueWithoutEstadoInput[]
    createMany?: RequisitoClienteCreateManyEstadoInputEnvelope
    set?: RequisitoClienteWhereUniqueInput | RequisitoClienteWhereUniqueInput[]
    disconnect?: RequisitoClienteWhereUniqueInput | RequisitoClienteWhereUniqueInput[]
    delete?: RequisitoClienteWhereUniqueInput | RequisitoClienteWhereUniqueInput[]
    connect?: RequisitoClienteWhereUniqueInput | RequisitoClienteWhereUniqueInput[]
    update?: RequisitoClienteUpdateWithWhereUniqueWithoutEstadoInput | RequisitoClienteUpdateWithWhereUniqueWithoutEstadoInput[]
    updateMany?: RequisitoClienteUpdateManyWithWhereWithoutEstadoInput | RequisitoClienteUpdateManyWithWhereWithoutEstadoInput[]
    deleteMany?: RequisitoClienteScalarWhereInput | RequisitoClienteScalarWhereInput[]
  }

  export type BitacoraEstadoUpdateManyWithoutAnteriorNestedInput = {
    create?: XOR<BitacoraEstadoCreateWithoutAnteriorInput, BitacoraEstadoUncheckedCreateWithoutAnteriorInput> | BitacoraEstadoCreateWithoutAnteriorInput[] | BitacoraEstadoUncheckedCreateWithoutAnteriorInput[]
    connectOrCreate?: BitacoraEstadoCreateOrConnectWithoutAnteriorInput | BitacoraEstadoCreateOrConnectWithoutAnteriorInput[]
    upsert?: BitacoraEstadoUpsertWithWhereUniqueWithoutAnteriorInput | BitacoraEstadoUpsertWithWhereUniqueWithoutAnteriorInput[]
    createMany?: BitacoraEstadoCreateManyAnteriorInputEnvelope
    set?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
    disconnect?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
    delete?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
    connect?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
    update?: BitacoraEstadoUpdateWithWhereUniqueWithoutAnteriorInput | BitacoraEstadoUpdateWithWhereUniqueWithoutAnteriorInput[]
    updateMany?: BitacoraEstadoUpdateManyWithWhereWithoutAnteriorInput | BitacoraEstadoUpdateManyWithWhereWithoutAnteriorInput[]
    deleteMany?: BitacoraEstadoScalarWhereInput | BitacoraEstadoScalarWhereInput[]
  }

  export type BitacoraEstadoUpdateManyWithoutNuevoNestedInput = {
    create?: XOR<BitacoraEstadoCreateWithoutNuevoInput, BitacoraEstadoUncheckedCreateWithoutNuevoInput> | BitacoraEstadoCreateWithoutNuevoInput[] | BitacoraEstadoUncheckedCreateWithoutNuevoInput[]
    connectOrCreate?: BitacoraEstadoCreateOrConnectWithoutNuevoInput | BitacoraEstadoCreateOrConnectWithoutNuevoInput[]
    upsert?: BitacoraEstadoUpsertWithWhereUniqueWithoutNuevoInput | BitacoraEstadoUpsertWithWhereUniqueWithoutNuevoInput[]
    createMany?: BitacoraEstadoCreateManyNuevoInputEnvelope
    set?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
    disconnect?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
    delete?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
    connect?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
    update?: BitacoraEstadoUpdateWithWhereUniqueWithoutNuevoInput | BitacoraEstadoUpdateWithWhereUniqueWithoutNuevoInput[]
    updateMany?: BitacoraEstadoUpdateManyWithWhereWithoutNuevoInput | BitacoraEstadoUpdateManyWithWhereWithoutNuevoInput[]
    deleteMany?: BitacoraEstadoScalarWhereInput | BitacoraEstadoScalarWhereInput[]
  }

  export type RequisitoClienteUncheckedUpdateManyWithoutEstadoNestedInput = {
    create?: XOR<RequisitoClienteCreateWithoutEstadoInput, RequisitoClienteUncheckedCreateWithoutEstadoInput> | RequisitoClienteCreateWithoutEstadoInput[] | RequisitoClienteUncheckedCreateWithoutEstadoInput[]
    connectOrCreate?: RequisitoClienteCreateOrConnectWithoutEstadoInput | RequisitoClienteCreateOrConnectWithoutEstadoInput[]
    upsert?: RequisitoClienteUpsertWithWhereUniqueWithoutEstadoInput | RequisitoClienteUpsertWithWhereUniqueWithoutEstadoInput[]
    createMany?: RequisitoClienteCreateManyEstadoInputEnvelope
    set?: RequisitoClienteWhereUniqueInput | RequisitoClienteWhereUniqueInput[]
    disconnect?: RequisitoClienteWhereUniqueInput | RequisitoClienteWhereUniqueInput[]
    delete?: RequisitoClienteWhereUniqueInput | RequisitoClienteWhereUniqueInput[]
    connect?: RequisitoClienteWhereUniqueInput | RequisitoClienteWhereUniqueInput[]
    update?: RequisitoClienteUpdateWithWhereUniqueWithoutEstadoInput | RequisitoClienteUpdateWithWhereUniqueWithoutEstadoInput[]
    updateMany?: RequisitoClienteUpdateManyWithWhereWithoutEstadoInput | RequisitoClienteUpdateManyWithWhereWithoutEstadoInput[]
    deleteMany?: RequisitoClienteScalarWhereInput | RequisitoClienteScalarWhereInput[]
  }

  export type BitacoraEstadoUncheckedUpdateManyWithoutAnteriorNestedInput = {
    create?: XOR<BitacoraEstadoCreateWithoutAnteriorInput, BitacoraEstadoUncheckedCreateWithoutAnteriorInput> | BitacoraEstadoCreateWithoutAnteriorInput[] | BitacoraEstadoUncheckedCreateWithoutAnteriorInput[]
    connectOrCreate?: BitacoraEstadoCreateOrConnectWithoutAnteriorInput | BitacoraEstadoCreateOrConnectWithoutAnteriorInput[]
    upsert?: BitacoraEstadoUpsertWithWhereUniqueWithoutAnteriorInput | BitacoraEstadoUpsertWithWhereUniqueWithoutAnteriorInput[]
    createMany?: BitacoraEstadoCreateManyAnteriorInputEnvelope
    set?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
    disconnect?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
    delete?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
    connect?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
    update?: BitacoraEstadoUpdateWithWhereUniqueWithoutAnteriorInput | BitacoraEstadoUpdateWithWhereUniqueWithoutAnteriorInput[]
    updateMany?: BitacoraEstadoUpdateManyWithWhereWithoutAnteriorInput | BitacoraEstadoUpdateManyWithWhereWithoutAnteriorInput[]
    deleteMany?: BitacoraEstadoScalarWhereInput | BitacoraEstadoScalarWhereInput[]
  }

  export type BitacoraEstadoUncheckedUpdateManyWithoutNuevoNestedInput = {
    create?: XOR<BitacoraEstadoCreateWithoutNuevoInput, BitacoraEstadoUncheckedCreateWithoutNuevoInput> | BitacoraEstadoCreateWithoutNuevoInput[] | BitacoraEstadoUncheckedCreateWithoutNuevoInput[]
    connectOrCreate?: BitacoraEstadoCreateOrConnectWithoutNuevoInput | BitacoraEstadoCreateOrConnectWithoutNuevoInput[]
    upsert?: BitacoraEstadoUpsertWithWhereUniqueWithoutNuevoInput | BitacoraEstadoUpsertWithWhereUniqueWithoutNuevoInput[]
    createMany?: BitacoraEstadoCreateManyNuevoInputEnvelope
    set?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
    disconnect?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
    delete?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
    connect?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
    update?: BitacoraEstadoUpdateWithWhereUniqueWithoutNuevoInput | BitacoraEstadoUpdateWithWhereUniqueWithoutNuevoInput[]
    updateMany?: BitacoraEstadoUpdateManyWithWhereWithoutNuevoInput | BitacoraEstadoUpdateManyWithWhereWithoutNuevoInput[]
    deleteMany?: BitacoraEstadoScalarWhereInput | BitacoraEstadoScalarWhereInput[]
  }

  export type ClienteCreateNestedOneWithoutRequisitosInput = {
    create?: XOR<ClienteCreateWithoutRequisitosInput, ClienteUncheckedCreateWithoutRequisitosInput>
    connectOrCreate?: ClienteCreateOrConnectWithoutRequisitosInput
    connect?: ClienteWhereUniqueInput
  }

  export type ArticuloCreateNestedOneWithoutRequisitosClienteInput = {
    create?: XOR<ArticuloCreateWithoutRequisitosClienteInput, ArticuloUncheckedCreateWithoutRequisitosClienteInput>
    connectOrCreate?: ArticuloCreateOrConnectWithoutRequisitosClienteInput
    connect?: ArticuloWhereUniqueInput
  }

  export type EstadoCreateNestedOneWithoutRequisitosInput = {
    create?: XOR<EstadoCreateWithoutRequisitosInput, EstadoUncheckedCreateWithoutRequisitosInput>
    connectOrCreate?: EstadoCreateOrConnectWithoutRequisitosInput
    connect?: EstadoWhereUniqueInput
  }

  export type BitacoraEstadoCreateNestedManyWithoutRequisitoInput = {
    create?: XOR<BitacoraEstadoCreateWithoutRequisitoInput, BitacoraEstadoUncheckedCreateWithoutRequisitoInput> | BitacoraEstadoCreateWithoutRequisitoInput[] | BitacoraEstadoUncheckedCreateWithoutRequisitoInput[]
    connectOrCreate?: BitacoraEstadoCreateOrConnectWithoutRequisitoInput | BitacoraEstadoCreateOrConnectWithoutRequisitoInput[]
    createMany?: BitacoraEstadoCreateManyRequisitoInputEnvelope
    connect?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
  }

  export type BitacoraEstadoUncheckedCreateNestedManyWithoutRequisitoInput = {
    create?: XOR<BitacoraEstadoCreateWithoutRequisitoInput, BitacoraEstadoUncheckedCreateWithoutRequisitoInput> | BitacoraEstadoCreateWithoutRequisitoInput[] | BitacoraEstadoUncheckedCreateWithoutRequisitoInput[]
    connectOrCreate?: BitacoraEstadoCreateOrConnectWithoutRequisitoInput | BitacoraEstadoCreateOrConnectWithoutRequisitoInput[]
    createMany?: BitacoraEstadoCreateManyRequisitoInputEnvelope
    connect?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
  }

  export type ClienteUpdateOneRequiredWithoutRequisitosNestedInput = {
    create?: XOR<ClienteCreateWithoutRequisitosInput, ClienteUncheckedCreateWithoutRequisitosInput>
    connectOrCreate?: ClienteCreateOrConnectWithoutRequisitosInput
    upsert?: ClienteUpsertWithoutRequisitosInput
    connect?: ClienteWhereUniqueInput
    update?: XOR<XOR<ClienteUpdateToOneWithWhereWithoutRequisitosInput, ClienteUpdateWithoutRequisitosInput>, ClienteUncheckedUpdateWithoutRequisitosInput>
  }

  export type ArticuloUpdateOneRequiredWithoutRequisitosClienteNestedInput = {
    create?: XOR<ArticuloCreateWithoutRequisitosClienteInput, ArticuloUncheckedCreateWithoutRequisitosClienteInput>
    connectOrCreate?: ArticuloCreateOrConnectWithoutRequisitosClienteInput
    upsert?: ArticuloUpsertWithoutRequisitosClienteInput
    connect?: ArticuloWhereUniqueInput
    update?: XOR<XOR<ArticuloUpdateToOneWithWhereWithoutRequisitosClienteInput, ArticuloUpdateWithoutRequisitosClienteInput>, ArticuloUncheckedUpdateWithoutRequisitosClienteInput>
  }

  export type EstadoUpdateOneWithoutRequisitosNestedInput = {
    create?: XOR<EstadoCreateWithoutRequisitosInput, EstadoUncheckedCreateWithoutRequisitosInput>
    connectOrCreate?: EstadoCreateOrConnectWithoutRequisitosInput
    upsert?: EstadoUpsertWithoutRequisitosInput
    disconnect?: EstadoWhereInput | boolean
    delete?: EstadoWhereInput | boolean
    connect?: EstadoWhereUniqueInput
    update?: XOR<XOR<EstadoUpdateToOneWithWhereWithoutRequisitosInput, EstadoUpdateWithoutRequisitosInput>, EstadoUncheckedUpdateWithoutRequisitosInput>
  }

  export type BitacoraEstadoUpdateManyWithoutRequisitoNestedInput = {
    create?: XOR<BitacoraEstadoCreateWithoutRequisitoInput, BitacoraEstadoUncheckedCreateWithoutRequisitoInput> | BitacoraEstadoCreateWithoutRequisitoInput[] | BitacoraEstadoUncheckedCreateWithoutRequisitoInput[]
    connectOrCreate?: BitacoraEstadoCreateOrConnectWithoutRequisitoInput | BitacoraEstadoCreateOrConnectWithoutRequisitoInput[]
    upsert?: BitacoraEstadoUpsertWithWhereUniqueWithoutRequisitoInput | BitacoraEstadoUpsertWithWhereUniqueWithoutRequisitoInput[]
    createMany?: BitacoraEstadoCreateManyRequisitoInputEnvelope
    set?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
    disconnect?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
    delete?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
    connect?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
    update?: BitacoraEstadoUpdateWithWhereUniqueWithoutRequisitoInput | BitacoraEstadoUpdateWithWhereUniqueWithoutRequisitoInput[]
    updateMany?: BitacoraEstadoUpdateManyWithWhereWithoutRequisitoInput | BitacoraEstadoUpdateManyWithWhereWithoutRequisitoInput[]
    deleteMany?: BitacoraEstadoScalarWhereInput | BitacoraEstadoScalarWhereInput[]
  }

  export type BitacoraEstadoUncheckedUpdateManyWithoutRequisitoNestedInput = {
    create?: XOR<BitacoraEstadoCreateWithoutRequisitoInput, BitacoraEstadoUncheckedCreateWithoutRequisitoInput> | BitacoraEstadoCreateWithoutRequisitoInput[] | BitacoraEstadoUncheckedCreateWithoutRequisitoInput[]
    connectOrCreate?: BitacoraEstadoCreateOrConnectWithoutRequisitoInput | BitacoraEstadoCreateOrConnectWithoutRequisitoInput[]
    upsert?: BitacoraEstadoUpsertWithWhereUniqueWithoutRequisitoInput | BitacoraEstadoUpsertWithWhereUniqueWithoutRequisitoInput[]
    createMany?: BitacoraEstadoCreateManyRequisitoInputEnvelope
    set?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
    disconnect?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
    delete?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
    connect?: BitacoraEstadoWhereUniqueInput | BitacoraEstadoWhereUniqueInput[]
    update?: BitacoraEstadoUpdateWithWhereUniqueWithoutRequisitoInput | BitacoraEstadoUpdateWithWhereUniqueWithoutRequisitoInput[]
    updateMany?: BitacoraEstadoUpdateManyWithWhereWithoutRequisitoInput | BitacoraEstadoUpdateManyWithWhereWithoutRequisitoInput[]
    deleteMany?: BitacoraEstadoScalarWhereInput | BitacoraEstadoScalarWhereInput[]
  }

  export type RequisitoClienteCreateNestedOneWithoutBitacoraInput = {
    create?: XOR<RequisitoClienteCreateWithoutBitacoraInput, RequisitoClienteUncheckedCreateWithoutBitacoraInput>
    connectOrCreate?: RequisitoClienteCreateOrConnectWithoutBitacoraInput
    connect?: RequisitoClienteWhereUniqueInput
  }

  export type EstadoCreateNestedOneWithoutBitacorasAnteriorInput = {
    create?: XOR<EstadoCreateWithoutBitacorasAnteriorInput, EstadoUncheckedCreateWithoutBitacorasAnteriorInput>
    connectOrCreate?: EstadoCreateOrConnectWithoutBitacorasAnteriorInput
    connect?: EstadoWhereUniqueInput
  }

  export type EstadoCreateNestedOneWithoutBitacorasNuevoInput = {
    create?: XOR<EstadoCreateWithoutBitacorasNuevoInput, EstadoUncheckedCreateWithoutBitacorasNuevoInput>
    connectOrCreate?: EstadoCreateOrConnectWithoutBitacorasNuevoInput
    connect?: EstadoWhereUniqueInput
  }

  export type UsuarioCreateNestedOneWithoutBitacorasInput = {
    create?: XOR<UsuarioCreateWithoutBitacorasInput, UsuarioUncheckedCreateWithoutBitacorasInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutBitacorasInput
    connect?: UsuarioWhereUniqueInput
  }

  export type RequisitoClienteUpdateOneRequiredWithoutBitacoraNestedInput = {
    create?: XOR<RequisitoClienteCreateWithoutBitacoraInput, RequisitoClienteUncheckedCreateWithoutBitacoraInput>
    connectOrCreate?: RequisitoClienteCreateOrConnectWithoutBitacoraInput
    upsert?: RequisitoClienteUpsertWithoutBitacoraInput
    connect?: RequisitoClienteWhereUniqueInput
    update?: XOR<XOR<RequisitoClienteUpdateToOneWithWhereWithoutBitacoraInput, RequisitoClienteUpdateWithoutBitacoraInput>, RequisitoClienteUncheckedUpdateWithoutBitacoraInput>
  }

  export type EstadoUpdateOneWithoutBitacorasAnteriorNestedInput = {
    create?: XOR<EstadoCreateWithoutBitacorasAnteriorInput, EstadoUncheckedCreateWithoutBitacorasAnteriorInput>
    connectOrCreate?: EstadoCreateOrConnectWithoutBitacorasAnteriorInput
    upsert?: EstadoUpsertWithoutBitacorasAnteriorInput
    disconnect?: EstadoWhereInput | boolean
    delete?: EstadoWhereInput | boolean
    connect?: EstadoWhereUniqueInput
    update?: XOR<XOR<EstadoUpdateToOneWithWhereWithoutBitacorasAnteriorInput, EstadoUpdateWithoutBitacorasAnteriorInput>, EstadoUncheckedUpdateWithoutBitacorasAnteriorInput>
  }

  export type EstadoUpdateOneRequiredWithoutBitacorasNuevoNestedInput = {
    create?: XOR<EstadoCreateWithoutBitacorasNuevoInput, EstadoUncheckedCreateWithoutBitacorasNuevoInput>
    connectOrCreate?: EstadoCreateOrConnectWithoutBitacorasNuevoInput
    upsert?: EstadoUpsertWithoutBitacorasNuevoInput
    connect?: EstadoWhereUniqueInput
    update?: XOR<XOR<EstadoUpdateToOneWithWhereWithoutBitacorasNuevoInput, EstadoUpdateWithoutBitacorasNuevoInput>, EstadoUncheckedUpdateWithoutBitacorasNuevoInput>
  }

  export type UsuarioUpdateOneRequiredWithoutBitacorasNestedInput = {
    create?: XOR<UsuarioCreateWithoutBitacorasInput, UsuarioUncheckedCreateWithoutBitacorasInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutBitacorasInput
    upsert?: UsuarioUpsertWithoutBitacorasInput
    connect?: UsuarioWhereUniqueInput
    update?: XOR<XOR<UsuarioUpdateToOneWithWhereWithoutBitacorasInput, UsuarioUpdateWithoutBitacorasInput>, UsuarioUncheckedUpdateWithoutBitacorasInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type UsuarioCreateWithoutRolInput = {
    nombre: string
    email: string
    passwordHash: string
    creadoEn?: Date | string
    tokens?: RefreshTokenCreateNestedManyWithoutUsuarioInput
    clientes?: UsuarioClienteCreateNestedManyWithoutUsuarioInput
    bitacoras?: BitacoraEstadoCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioUncheckedCreateWithoutRolInput = {
    id?: number
    nombre: string
    email: string
    passwordHash: string
    creadoEn?: Date | string
    tokens?: RefreshTokenUncheckedCreateNestedManyWithoutUsuarioInput
    clientes?: UsuarioClienteUncheckedCreateNestedManyWithoutUsuarioInput
    bitacoras?: BitacoraEstadoUncheckedCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioCreateOrConnectWithoutRolInput = {
    where: UsuarioWhereUniqueInput
    create: XOR<UsuarioCreateWithoutRolInput, UsuarioUncheckedCreateWithoutRolInput>
  }

  export type UsuarioCreateManyRolInputEnvelope = {
    data: UsuarioCreateManyRolInput | UsuarioCreateManyRolInput[]
    skipDuplicates?: boolean
  }

  export type UsuarioUpsertWithWhereUniqueWithoutRolInput = {
    where: UsuarioWhereUniqueInput
    update: XOR<UsuarioUpdateWithoutRolInput, UsuarioUncheckedUpdateWithoutRolInput>
    create: XOR<UsuarioCreateWithoutRolInput, UsuarioUncheckedCreateWithoutRolInput>
  }

  export type UsuarioUpdateWithWhereUniqueWithoutRolInput = {
    where: UsuarioWhereUniqueInput
    data: XOR<UsuarioUpdateWithoutRolInput, UsuarioUncheckedUpdateWithoutRolInput>
  }

  export type UsuarioUpdateManyWithWhereWithoutRolInput = {
    where: UsuarioScalarWhereInput
    data: XOR<UsuarioUpdateManyMutationInput, UsuarioUncheckedUpdateManyWithoutRolInput>
  }

  export type UsuarioScalarWhereInput = {
    AND?: UsuarioScalarWhereInput | UsuarioScalarWhereInput[]
    OR?: UsuarioScalarWhereInput[]
    NOT?: UsuarioScalarWhereInput | UsuarioScalarWhereInput[]
    id?: IntFilter<"Usuario"> | number
    nombre?: StringFilter<"Usuario"> | string
    email?: StringFilter<"Usuario"> | string
    passwordHash?: StringFilter<"Usuario"> | string
    rolId?: IntFilter<"Usuario"> | number
    creadoEn?: DateTimeFilter<"Usuario"> | Date | string
  }

  export type RolCreateWithoutUsuariosInput = {
    nombre: string
    descripcion?: string | null
  }

  export type RolUncheckedCreateWithoutUsuariosInput = {
    id?: number
    nombre: string
    descripcion?: string | null
  }

  export type RolCreateOrConnectWithoutUsuariosInput = {
    where: RolWhereUniqueInput
    create: XOR<RolCreateWithoutUsuariosInput, RolUncheckedCreateWithoutUsuariosInput>
  }

  export type RefreshTokenCreateWithoutUsuarioInput = {
    tokenHash: string
    caducaEn: Date | string
  }

  export type RefreshTokenUncheckedCreateWithoutUsuarioInput = {
    id?: number
    tokenHash: string
    caducaEn: Date | string
  }

  export type RefreshTokenCreateOrConnectWithoutUsuarioInput = {
    where: RefreshTokenWhereUniqueInput
    create: XOR<RefreshTokenCreateWithoutUsuarioInput, RefreshTokenUncheckedCreateWithoutUsuarioInput>
  }

  export type RefreshTokenCreateManyUsuarioInputEnvelope = {
    data: RefreshTokenCreateManyUsuarioInput | RefreshTokenCreateManyUsuarioInput[]
    skipDuplicates?: boolean
  }

  export type UsuarioClienteCreateWithoutUsuarioInput = {
    cliente: ClienteCreateNestedOneWithoutUsuariosInput
  }

  export type UsuarioClienteUncheckedCreateWithoutUsuarioInput = {
    clienteId: number
  }

  export type UsuarioClienteCreateOrConnectWithoutUsuarioInput = {
    where: UsuarioClienteWhereUniqueInput
    create: XOR<UsuarioClienteCreateWithoutUsuarioInput, UsuarioClienteUncheckedCreateWithoutUsuarioInput>
  }

  export type UsuarioClienteCreateManyUsuarioInputEnvelope = {
    data: UsuarioClienteCreateManyUsuarioInput | UsuarioClienteCreateManyUsuarioInput[]
    skipDuplicates?: boolean
  }

  export type BitacoraEstadoCreateWithoutUsuarioInput = {
    creadoEn?: Date | string
    requisito: RequisitoClienteCreateNestedOneWithoutBitacoraInput
    anterior?: EstadoCreateNestedOneWithoutBitacorasAnteriorInput
    nuevo: EstadoCreateNestedOneWithoutBitacorasNuevoInput
  }

  export type BitacoraEstadoUncheckedCreateWithoutUsuarioInput = {
    id?: number
    reqClienteId: number
    estadoAnterior?: number | null
    estadoNuevo: number
    creadoEn?: Date | string
  }

  export type BitacoraEstadoCreateOrConnectWithoutUsuarioInput = {
    where: BitacoraEstadoWhereUniqueInput
    create: XOR<BitacoraEstadoCreateWithoutUsuarioInput, BitacoraEstadoUncheckedCreateWithoutUsuarioInput>
  }

  export type BitacoraEstadoCreateManyUsuarioInputEnvelope = {
    data: BitacoraEstadoCreateManyUsuarioInput | BitacoraEstadoCreateManyUsuarioInput[]
    skipDuplicates?: boolean
  }

  export type RolUpsertWithoutUsuariosInput = {
    update: XOR<RolUpdateWithoutUsuariosInput, RolUncheckedUpdateWithoutUsuariosInput>
    create: XOR<RolCreateWithoutUsuariosInput, RolUncheckedCreateWithoutUsuariosInput>
    where?: RolWhereInput
  }

  export type RolUpdateToOneWithWhereWithoutUsuariosInput = {
    where?: RolWhereInput
    data: XOR<RolUpdateWithoutUsuariosInput, RolUncheckedUpdateWithoutUsuariosInput>
  }

  export type RolUpdateWithoutUsuariosInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type RolUncheckedUpdateWithoutUsuariosInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type RefreshTokenUpsertWithWhereUniqueWithoutUsuarioInput = {
    where: RefreshTokenWhereUniqueInput
    update: XOR<RefreshTokenUpdateWithoutUsuarioInput, RefreshTokenUncheckedUpdateWithoutUsuarioInput>
    create: XOR<RefreshTokenCreateWithoutUsuarioInput, RefreshTokenUncheckedCreateWithoutUsuarioInput>
  }

  export type RefreshTokenUpdateWithWhereUniqueWithoutUsuarioInput = {
    where: RefreshTokenWhereUniqueInput
    data: XOR<RefreshTokenUpdateWithoutUsuarioInput, RefreshTokenUncheckedUpdateWithoutUsuarioInput>
  }

  export type RefreshTokenUpdateManyWithWhereWithoutUsuarioInput = {
    where: RefreshTokenScalarWhereInput
    data: XOR<RefreshTokenUpdateManyMutationInput, RefreshTokenUncheckedUpdateManyWithoutUsuarioInput>
  }

  export type RefreshTokenScalarWhereInput = {
    AND?: RefreshTokenScalarWhereInput | RefreshTokenScalarWhereInput[]
    OR?: RefreshTokenScalarWhereInput[]
    NOT?: RefreshTokenScalarWhereInput | RefreshTokenScalarWhereInput[]
    id?: IntFilter<"RefreshToken"> | number
    usuarioId?: IntFilter<"RefreshToken"> | number
    tokenHash?: StringFilter<"RefreshToken"> | string
    caducaEn?: DateTimeFilter<"RefreshToken"> | Date | string
  }

  export type UsuarioClienteUpsertWithWhereUniqueWithoutUsuarioInput = {
    where: UsuarioClienteWhereUniqueInput
    update: XOR<UsuarioClienteUpdateWithoutUsuarioInput, UsuarioClienteUncheckedUpdateWithoutUsuarioInput>
    create: XOR<UsuarioClienteCreateWithoutUsuarioInput, UsuarioClienteUncheckedCreateWithoutUsuarioInput>
  }

  export type UsuarioClienteUpdateWithWhereUniqueWithoutUsuarioInput = {
    where: UsuarioClienteWhereUniqueInput
    data: XOR<UsuarioClienteUpdateWithoutUsuarioInput, UsuarioClienteUncheckedUpdateWithoutUsuarioInput>
  }

  export type UsuarioClienteUpdateManyWithWhereWithoutUsuarioInput = {
    where: UsuarioClienteScalarWhereInput
    data: XOR<UsuarioClienteUpdateManyMutationInput, UsuarioClienteUncheckedUpdateManyWithoutUsuarioInput>
  }

  export type UsuarioClienteScalarWhereInput = {
    AND?: UsuarioClienteScalarWhereInput | UsuarioClienteScalarWhereInput[]
    OR?: UsuarioClienteScalarWhereInput[]
    NOT?: UsuarioClienteScalarWhereInput | UsuarioClienteScalarWhereInput[]
    usuarioId?: IntFilter<"UsuarioCliente"> | number
    clienteId?: IntFilter<"UsuarioCliente"> | number
  }

  export type BitacoraEstadoUpsertWithWhereUniqueWithoutUsuarioInput = {
    where: BitacoraEstadoWhereUniqueInput
    update: XOR<BitacoraEstadoUpdateWithoutUsuarioInput, BitacoraEstadoUncheckedUpdateWithoutUsuarioInput>
    create: XOR<BitacoraEstadoCreateWithoutUsuarioInput, BitacoraEstadoUncheckedCreateWithoutUsuarioInput>
  }

  export type BitacoraEstadoUpdateWithWhereUniqueWithoutUsuarioInput = {
    where: BitacoraEstadoWhereUniqueInput
    data: XOR<BitacoraEstadoUpdateWithoutUsuarioInput, BitacoraEstadoUncheckedUpdateWithoutUsuarioInput>
  }

  export type BitacoraEstadoUpdateManyWithWhereWithoutUsuarioInput = {
    where: BitacoraEstadoScalarWhereInput
    data: XOR<BitacoraEstadoUpdateManyMutationInput, BitacoraEstadoUncheckedUpdateManyWithoutUsuarioInput>
  }

  export type BitacoraEstadoScalarWhereInput = {
    AND?: BitacoraEstadoScalarWhereInput | BitacoraEstadoScalarWhereInput[]
    OR?: BitacoraEstadoScalarWhereInput[]
    NOT?: BitacoraEstadoScalarWhereInput | BitacoraEstadoScalarWhereInput[]
    id?: IntFilter<"BitacoraEstado"> | number
    reqClienteId?: IntFilter<"BitacoraEstado"> | number
    estadoAnterior?: IntNullableFilter<"BitacoraEstado"> | number | null
    estadoNuevo?: IntFilter<"BitacoraEstado"> | number
    usuarioId?: IntFilter<"BitacoraEstado"> | number
    creadoEn?: DateTimeFilter<"BitacoraEstado"> | Date | string
  }

  export type UsuarioCreateWithoutTokensInput = {
    nombre: string
    email: string
    passwordHash: string
    creadoEn?: Date | string
    rol: RolCreateNestedOneWithoutUsuariosInput
    clientes?: UsuarioClienteCreateNestedManyWithoutUsuarioInput
    bitacoras?: BitacoraEstadoCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioUncheckedCreateWithoutTokensInput = {
    id?: number
    nombre: string
    email: string
    passwordHash: string
    rolId: number
    creadoEn?: Date | string
    clientes?: UsuarioClienteUncheckedCreateNestedManyWithoutUsuarioInput
    bitacoras?: BitacoraEstadoUncheckedCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioCreateOrConnectWithoutTokensInput = {
    where: UsuarioWhereUniqueInput
    create: XOR<UsuarioCreateWithoutTokensInput, UsuarioUncheckedCreateWithoutTokensInput>
  }

  export type UsuarioUpsertWithoutTokensInput = {
    update: XOR<UsuarioUpdateWithoutTokensInput, UsuarioUncheckedUpdateWithoutTokensInput>
    create: XOR<UsuarioCreateWithoutTokensInput, UsuarioUncheckedCreateWithoutTokensInput>
    where?: UsuarioWhereInput
  }

  export type UsuarioUpdateToOneWithWhereWithoutTokensInput = {
    where?: UsuarioWhereInput
    data: XOR<UsuarioUpdateWithoutTokensInput, UsuarioUncheckedUpdateWithoutTokensInput>
  }

  export type UsuarioUpdateWithoutTokensInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
    rol?: RolUpdateOneRequiredWithoutUsuariosNestedInput
    clientes?: UsuarioClienteUpdateManyWithoutUsuarioNestedInput
    bitacoras?: BitacoraEstadoUpdateManyWithoutUsuarioNestedInput
  }

  export type UsuarioUncheckedUpdateWithoutTokensInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    rolId?: IntFieldUpdateOperationsInput | number
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
    clientes?: UsuarioClienteUncheckedUpdateManyWithoutUsuarioNestedInput
    bitacoras?: BitacoraEstadoUncheckedUpdateManyWithoutUsuarioNestedInput
  }

  export type UsuarioClienteCreateWithoutClienteInput = {
    usuario: UsuarioCreateNestedOneWithoutClientesInput
  }

  export type UsuarioClienteUncheckedCreateWithoutClienteInput = {
    usuarioId: number
  }

  export type UsuarioClienteCreateOrConnectWithoutClienteInput = {
    where: UsuarioClienteWhereUniqueInput
    create: XOR<UsuarioClienteCreateWithoutClienteInput, UsuarioClienteUncheckedCreateWithoutClienteInput>
  }

  export type UsuarioClienteCreateManyClienteInputEnvelope = {
    data: UsuarioClienteCreateManyClienteInput | UsuarioClienteCreateManyClienteInput[]
    skipDuplicates?: boolean
  }

  export type RequisitoClienteCreateWithoutClienteInput = {
    nombreDocEntregado?: string | null
    fechaEntrega?: Date | string | null
    evidenciaUrl?: string | null
    observaciones?: string | null
    actualizadoEn?: Date | string
    articulo: ArticuloCreateNestedOneWithoutRequisitosClienteInput
    estado?: EstadoCreateNestedOneWithoutRequisitosInput
    bitacora?: BitacoraEstadoCreateNestedManyWithoutRequisitoInput
  }

  export type RequisitoClienteUncheckedCreateWithoutClienteInput = {
    id?: number
    articuloId: number
    estadoId?: number | null
    nombreDocEntregado?: string | null
    fechaEntrega?: Date | string | null
    evidenciaUrl?: string | null
    observaciones?: string | null
    actualizadoEn?: Date | string
    bitacora?: BitacoraEstadoUncheckedCreateNestedManyWithoutRequisitoInput
  }

  export type RequisitoClienteCreateOrConnectWithoutClienteInput = {
    where: RequisitoClienteWhereUniqueInput
    create: XOR<RequisitoClienteCreateWithoutClienteInput, RequisitoClienteUncheckedCreateWithoutClienteInput>
  }

  export type RequisitoClienteCreateManyClienteInputEnvelope = {
    data: RequisitoClienteCreateManyClienteInput | RequisitoClienteCreateManyClienteInput[]
    skipDuplicates?: boolean
  }

  export type UsuarioClienteUpsertWithWhereUniqueWithoutClienteInput = {
    where: UsuarioClienteWhereUniqueInput
    update: XOR<UsuarioClienteUpdateWithoutClienteInput, UsuarioClienteUncheckedUpdateWithoutClienteInput>
    create: XOR<UsuarioClienteCreateWithoutClienteInput, UsuarioClienteUncheckedCreateWithoutClienteInput>
  }

  export type UsuarioClienteUpdateWithWhereUniqueWithoutClienteInput = {
    where: UsuarioClienteWhereUniqueInput
    data: XOR<UsuarioClienteUpdateWithoutClienteInput, UsuarioClienteUncheckedUpdateWithoutClienteInput>
  }

  export type UsuarioClienteUpdateManyWithWhereWithoutClienteInput = {
    where: UsuarioClienteScalarWhereInput
    data: XOR<UsuarioClienteUpdateManyMutationInput, UsuarioClienteUncheckedUpdateManyWithoutClienteInput>
  }

  export type RequisitoClienteUpsertWithWhereUniqueWithoutClienteInput = {
    where: RequisitoClienteWhereUniqueInput
    update: XOR<RequisitoClienteUpdateWithoutClienteInput, RequisitoClienteUncheckedUpdateWithoutClienteInput>
    create: XOR<RequisitoClienteCreateWithoutClienteInput, RequisitoClienteUncheckedCreateWithoutClienteInput>
  }

  export type RequisitoClienteUpdateWithWhereUniqueWithoutClienteInput = {
    where: RequisitoClienteWhereUniqueInput
    data: XOR<RequisitoClienteUpdateWithoutClienteInput, RequisitoClienteUncheckedUpdateWithoutClienteInput>
  }

  export type RequisitoClienteUpdateManyWithWhereWithoutClienteInput = {
    where: RequisitoClienteScalarWhereInput
    data: XOR<RequisitoClienteUpdateManyMutationInput, RequisitoClienteUncheckedUpdateManyWithoutClienteInput>
  }

  export type RequisitoClienteScalarWhereInput = {
    AND?: RequisitoClienteScalarWhereInput | RequisitoClienteScalarWhereInput[]
    OR?: RequisitoClienteScalarWhereInput[]
    NOT?: RequisitoClienteScalarWhereInput | RequisitoClienteScalarWhereInput[]
    id?: IntFilter<"RequisitoCliente"> | number
    clienteId?: IntFilter<"RequisitoCliente"> | number
    articuloId?: IntFilter<"RequisitoCliente"> | number
    estadoId?: IntNullableFilter<"RequisitoCliente"> | number | null
    nombreDocEntregado?: StringNullableFilter<"RequisitoCliente"> | string | null
    fechaEntrega?: DateTimeNullableFilter<"RequisitoCliente"> | Date | string | null
    evidenciaUrl?: StringNullableFilter<"RequisitoCliente"> | string | null
    observaciones?: StringNullableFilter<"RequisitoCliente"> | string | null
    actualizadoEn?: DateTimeFilter<"RequisitoCliente"> | Date | string
  }

  export type UsuarioCreateWithoutClientesInput = {
    nombre: string
    email: string
    passwordHash: string
    creadoEn?: Date | string
    rol: RolCreateNestedOneWithoutUsuariosInput
    tokens?: RefreshTokenCreateNestedManyWithoutUsuarioInput
    bitacoras?: BitacoraEstadoCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioUncheckedCreateWithoutClientesInput = {
    id?: number
    nombre: string
    email: string
    passwordHash: string
    rolId: number
    creadoEn?: Date | string
    tokens?: RefreshTokenUncheckedCreateNestedManyWithoutUsuarioInput
    bitacoras?: BitacoraEstadoUncheckedCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioCreateOrConnectWithoutClientesInput = {
    where: UsuarioWhereUniqueInput
    create: XOR<UsuarioCreateWithoutClientesInput, UsuarioUncheckedCreateWithoutClientesInput>
  }

  export type ClienteCreateWithoutUsuariosInput = {
    nombre: string
    nit?: string | null
    direccion?: string | null
    contactoNombre?: string | null
    contactoEmail?: string | null
    contactoTel?: string | null
    creadoEn?: Date | string
    requisitos?: RequisitoClienteCreateNestedManyWithoutClienteInput
  }

  export type ClienteUncheckedCreateWithoutUsuariosInput = {
    id?: number
    nombre: string
    nit?: string | null
    direccion?: string | null
    contactoNombre?: string | null
    contactoEmail?: string | null
    contactoTel?: string | null
    creadoEn?: Date | string
    requisitos?: RequisitoClienteUncheckedCreateNestedManyWithoutClienteInput
  }

  export type ClienteCreateOrConnectWithoutUsuariosInput = {
    where: ClienteWhereUniqueInput
    create: XOR<ClienteCreateWithoutUsuariosInput, ClienteUncheckedCreateWithoutUsuariosInput>
  }

  export type UsuarioUpsertWithoutClientesInput = {
    update: XOR<UsuarioUpdateWithoutClientesInput, UsuarioUncheckedUpdateWithoutClientesInput>
    create: XOR<UsuarioCreateWithoutClientesInput, UsuarioUncheckedCreateWithoutClientesInput>
    where?: UsuarioWhereInput
  }

  export type UsuarioUpdateToOneWithWhereWithoutClientesInput = {
    where?: UsuarioWhereInput
    data: XOR<UsuarioUpdateWithoutClientesInput, UsuarioUncheckedUpdateWithoutClientesInput>
  }

  export type UsuarioUpdateWithoutClientesInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
    rol?: RolUpdateOneRequiredWithoutUsuariosNestedInput
    tokens?: RefreshTokenUpdateManyWithoutUsuarioNestedInput
    bitacoras?: BitacoraEstadoUpdateManyWithoutUsuarioNestedInput
  }

  export type UsuarioUncheckedUpdateWithoutClientesInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    rolId?: IntFieldUpdateOperationsInput | number
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
    tokens?: RefreshTokenUncheckedUpdateManyWithoutUsuarioNestedInput
    bitacoras?: BitacoraEstadoUncheckedUpdateManyWithoutUsuarioNestedInput
  }

  export type ClienteUpsertWithoutUsuariosInput = {
    update: XOR<ClienteUpdateWithoutUsuariosInput, ClienteUncheckedUpdateWithoutUsuariosInput>
    create: XOR<ClienteCreateWithoutUsuariosInput, ClienteUncheckedCreateWithoutUsuariosInput>
    where?: ClienteWhereInput
  }

  export type ClienteUpdateToOneWithWhereWithoutUsuariosInput = {
    where?: ClienteWhereInput
    data: XOR<ClienteUpdateWithoutUsuariosInput, ClienteUncheckedUpdateWithoutUsuariosInput>
  }

  export type ClienteUpdateWithoutUsuariosInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    nit?: NullableStringFieldUpdateOperationsInput | string | null
    direccion?: NullableStringFieldUpdateOperationsInput | string | null
    contactoNombre?: NullableStringFieldUpdateOperationsInput | string | null
    contactoEmail?: NullableStringFieldUpdateOperationsInput | string | null
    contactoTel?: NullableStringFieldUpdateOperationsInput | string | null
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
    requisitos?: RequisitoClienteUpdateManyWithoutClienteNestedInput
  }

  export type ClienteUncheckedUpdateWithoutUsuariosInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    nit?: NullableStringFieldUpdateOperationsInput | string | null
    direccion?: NullableStringFieldUpdateOperationsInput | string | null
    contactoNombre?: NullableStringFieldUpdateOperationsInput | string | null
    contactoEmail?: NullableStringFieldUpdateOperationsInput | string | null
    contactoTel?: NullableStringFieldUpdateOperationsInput | string | null
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
    requisitos?: RequisitoClienteUncheckedUpdateManyWithoutClienteNestedInput
  }

  export type NormaCreateWithoutTipoInput = {
    codigo: string
    titulo: string
    descripcion?: string | null
    fechaPublicacion?: Date | string | null
    urlOficial?: string | null
    articulos?: ArticuloCreateNestedManyWithoutNormaInput
  }

  export type NormaUncheckedCreateWithoutTipoInput = {
    id?: number
    codigo: string
    titulo: string
    descripcion?: string | null
    fechaPublicacion?: Date | string | null
    urlOficial?: string | null
    articulos?: ArticuloUncheckedCreateNestedManyWithoutNormaInput
  }

  export type NormaCreateOrConnectWithoutTipoInput = {
    where: NormaWhereUniqueInput
    create: XOR<NormaCreateWithoutTipoInput, NormaUncheckedCreateWithoutTipoInput>
  }

  export type NormaCreateManyTipoInputEnvelope = {
    data: NormaCreateManyTipoInput | NormaCreateManyTipoInput[]
    skipDuplicates?: boolean
  }

  export type NormaUpsertWithWhereUniqueWithoutTipoInput = {
    where: NormaWhereUniqueInput
    update: XOR<NormaUpdateWithoutTipoInput, NormaUncheckedUpdateWithoutTipoInput>
    create: XOR<NormaCreateWithoutTipoInput, NormaUncheckedCreateWithoutTipoInput>
  }

  export type NormaUpdateWithWhereUniqueWithoutTipoInput = {
    where: NormaWhereUniqueInput
    data: XOR<NormaUpdateWithoutTipoInput, NormaUncheckedUpdateWithoutTipoInput>
  }

  export type NormaUpdateManyWithWhereWithoutTipoInput = {
    where: NormaScalarWhereInput
    data: XOR<NormaUpdateManyMutationInput, NormaUncheckedUpdateManyWithoutTipoInput>
  }

  export type NormaScalarWhereInput = {
    AND?: NormaScalarWhereInput | NormaScalarWhereInput[]
    OR?: NormaScalarWhereInput[]
    NOT?: NormaScalarWhereInput | NormaScalarWhereInput[]
    id?: IntFilter<"Norma"> | number
    codigo?: StringFilter<"Norma"> | string
    titulo?: StringFilter<"Norma"> | string
    tipoId?: IntFilter<"Norma"> | number
    descripcion?: StringNullableFilter<"Norma"> | string | null
    fechaPublicacion?: DateTimeNullableFilter<"Norma"> | Date | string | null
    urlOficial?: StringNullableFilter<"Norma"> | string | null
  }

  export type TipoRequisitoCreateWithoutNormasInput = {
    nombre: string
    descripcion?: string | null
  }

  export type TipoRequisitoUncheckedCreateWithoutNormasInput = {
    id?: number
    nombre: string
    descripcion?: string | null
  }

  export type TipoRequisitoCreateOrConnectWithoutNormasInput = {
    where: TipoRequisitoWhereUniqueInput
    create: XOR<TipoRequisitoCreateWithoutNormasInput, TipoRequisitoUncheckedCreateWithoutNormasInput>
  }

  export type ArticuloCreateWithoutNormaInput = {
    numero?: string | null
    titulo?: string | null
    texto?: string | null
    requisitosCliente?: RequisitoClienteCreateNestedManyWithoutArticuloInput
  }

  export type ArticuloUncheckedCreateWithoutNormaInput = {
    id?: number
    numero?: string | null
    titulo?: string | null
    texto?: string | null
    requisitosCliente?: RequisitoClienteUncheckedCreateNestedManyWithoutArticuloInput
  }

  export type ArticuloCreateOrConnectWithoutNormaInput = {
    where: ArticuloWhereUniqueInput
    create: XOR<ArticuloCreateWithoutNormaInput, ArticuloUncheckedCreateWithoutNormaInput>
  }

  export type ArticuloCreateManyNormaInputEnvelope = {
    data: ArticuloCreateManyNormaInput | ArticuloCreateManyNormaInput[]
    skipDuplicates?: boolean
  }

  export type TipoRequisitoUpsertWithoutNormasInput = {
    update: XOR<TipoRequisitoUpdateWithoutNormasInput, TipoRequisitoUncheckedUpdateWithoutNormasInput>
    create: XOR<TipoRequisitoCreateWithoutNormasInput, TipoRequisitoUncheckedCreateWithoutNormasInput>
    where?: TipoRequisitoWhereInput
  }

  export type TipoRequisitoUpdateToOneWithWhereWithoutNormasInput = {
    where?: TipoRequisitoWhereInput
    data: XOR<TipoRequisitoUpdateWithoutNormasInput, TipoRequisitoUncheckedUpdateWithoutNormasInput>
  }

  export type TipoRequisitoUpdateWithoutNormasInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type TipoRequisitoUncheckedUpdateWithoutNormasInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ArticuloUpsertWithWhereUniqueWithoutNormaInput = {
    where: ArticuloWhereUniqueInput
    update: XOR<ArticuloUpdateWithoutNormaInput, ArticuloUncheckedUpdateWithoutNormaInput>
    create: XOR<ArticuloCreateWithoutNormaInput, ArticuloUncheckedCreateWithoutNormaInput>
  }

  export type ArticuloUpdateWithWhereUniqueWithoutNormaInput = {
    where: ArticuloWhereUniqueInput
    data: XOR<ArticuloUpdateWithoutNormaInput, ArticuloUncheckedUpdateWithoutNormaInput>
  }

  export type ArticuloUpdateManyWithWhereWithoutNormaInput = {
    where: ArticuloScalarWhereInput
    data: XOR<ArticuloUpdateManyMutationInput, ArticuloUncheckedUpdateManyWithoutNormaInput>
  }

  export type ArticuloScalarWhereInput = {
    AND?: ArticuloScalarWhereInput | ArticuloScalarWhereInput[]
    OR?: ArticuloScalarWhereInput[]
    NOT?: ArticuloScalarWhereInput | ArticuloScalarWhereInput[]
    id?: IntFilter<"Articulo"> | number
    normaId?: IntFilter<"Articulo"> | number
    numero?: StringNullableFilter<"Articulo"> | string | null
    titulo?: StringNullableFilter<"Articulo"> | string | null
    texto?: StringNullableFilter<"Articulo"> | string | null
  }

  export type NormaCreateWithoutArticulosInput = {
    codigo: string
    titulo: string
    descripcion?: string | null
    fechaPublicacion?: Date | string | null
    urlOficial?: string | null
    tipo: TipoRequisitoCreateNestedOneWithoutNormasInput
  }

  export type NormaUncheckedCreateWithoutArticulosInput = {
    id?: number
    codigo: string
    titulo: string
    tipoId: number
    descripcion?: string | null
    fechaPublicacion?: Date | string | null
    urlOficial?: string | null
  }

  export type NormaCreateOrConnectWithoutArticulosInput = {
    where: NormaWhereUniqueInput
    create: XOR<NormaCreateWithoutArticulosInput, NormaUncheckedCreateWithoutArticulosInput>
  }

  export type RequisitoClienteCreateWithoutArticuloInput = {
    nombreDocEntregado?: string | null
    fechaEntrega?: Date | string | null
    evidenciaUrl?: string | null
    observaciones?: string | null
    actualizadoEn?: Date | string
    cliente: ClienteCreateNestedOneWithoutRequisitosInput
    estado?: EstadoCreateNestedOneWithoutRequisitosInput
    bitacora?: BitacoraEstadoCreateNestedManyWithoutRequisitoInput
  }

  export type RequisitoClienteUncheckedCreateWithoutArticuloInput = {
    id?: number
    clienteId: number
    estadoId?: number | null
    nombreDocEntregado?: string | null
    fechaEntrega?: Date | string | null
    evidenciaUrl?: string | null
    observaciones?: string | null
    actualizadoEn?: Date | string
    bitacora?: BitacoraEstadoUncheckedCreateNestedManyWithoutRequisitoInput
  }

  export type RequisitoClienteCreateOrConnectWithoutArticuloInput = {
    where: RequisitoClienteWhereUniqueInput
    create: XOR<RequisitoClienteCreateWithoutArticuloInput, RequisitoClienteUncheckedCreateWithoutArticuloInput>
  }

  export type RequisitoClienteCreateManyArticuloInputEnvelope = {
    data: RequisitoClienteCreateManyArticuloInput | RequisitoClienteCreateManyArticuloInput[]
    skipDuplicates?: boolean
  }

  export type NormaUpsertWithoutArticulosInput = {
    update: XOR<NormaUpdateWithoutArticulosInput, NormaUncheckedUpdateWithoutArticulosInput>
    create: XOR<NormaCreateWithoutArticulosInput, NormaUncheckedCreateWithoutArticulosInput>
    where?: NormaWhereInput
  }

  export type NormaUpdateToOneWithWhereWithoutArticulosInput = {
    where?: NormaWhereInput
    data: XOR<NormaUpdateWithoutArticulosInput, NormaUncheckedUpdateWithoutArticulosInput>
  }

  export type NormaUpdateWithoutArticulosInput = {
    codigo?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    fechaPublicacion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    urlOficial?: NullableStringFieldUpdateOperationsInput | string | null
    tipo?: TipoRequisitoUpdateOneRequiredWithoutNormasNestedInput
  }

  export type NormaUncheckedUpdateWithoutArticulosInput = {
    id?: IntFieldUpdateOperationsInput | number
    codigo?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    tipoId?: IntFieldUpdateOperationsInput | number
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    fechaPublicacion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    urlOficial?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type RequisitoClienteUpsertWithWhereUniqueWithoutArticuloInput = {
    where: RequisitoClienteWhereUniqueInput
    update: XOR<RequisitoClienteUpdateWithoutArticuloInput, RequisitoClienteUncheckedUpdateWithoutArticuloInput>
    create: XOR<RequisitoClienteCreateWithoutArticuloInput, RequisitoClienteUncheckedCreateWithoutArticuloInput>
  }

  export type RequisitoClienteUpdateWithWhereUniqueWithoutArticuloInput = {
    where: RequisitoClienteWhereUniqueInput
    data: XOR<RequisitoClienteUpdateWithoutArticuloInput, RequisitoClienteUncheckedUpdateWithoutArticuloInput>
  }

  export type RequisitoClienteUpdateManyWithWhereWithoutArticuloInput = {
    where: RequisitoClienteScalarWhereInput
    data: XOR<RequisitoClienteUpdateManyMutationInput, RequisitoClienteUncheckedUpdateManyWithoutArticuloInput>
  }

  export type RequisitoClienteCreateWithoutEstadoInput = {
    nombreDocEntregado?: string | null
    fechaEntrega?: Date | string | null
    evidenciaUrl?: string | null
    observaciones?: string | null
    actualizadoEn?: Date | string
    cliente: ClienteCreateNestedOneWithoutRequisitosInput
    articulo: ArticuloCreateNestedOneWithoutRequisitosClienteInput
    bitacora?: BitacoraEstadoCreateNestedManyWithoutRequisitoInput
  }

  export type RequisitoClienteUncheckedCreateWithoutEstadoInput = {
    id?: number
    clienteId: number
    articuloId: number
    nombreDocEntregado?: string | null
    fechaEntrega?: Date | string | null
    evidenciaUrl?: string | null
    observaciones?: string | null
    actualizadoEn?: Date | string
    bitacora?: BitacoraEstadoUncheckedCreateNestedManyWithoutRequisitoInput
  }

  export type RequisitoClienteCreateOrConnectWithoutEstadoInput = {
    where: RequisitoClienteWhereUniqueInput
    create: XOR<RequisitoClienteCreateWithoutEstadoInput, RequisitoClienteUncheckedCreateWithoutEstadoInput>
  }

  export type RequisitoClienteCreateManyEstadoInputEnvelope = {
    data: RequisitoClienteCreateManyEstadoInput | RequisitoClienteCreateManyEstadoInput[]
    skipDuplicates?: boolean
  }

  export type BitacoraEstadoCreateWithoutAnteriorInput = {
    creadoEn?: Date | string
    requisito: RequisitoClienteCreateNestedOneWithoutBitacoraInput
    nuevo: EstadoCreateNestedOneWithoutBitacorasNuevoInput
    usuario: UsuarioCreateNestedOneWithoutBitacorasInput
  }

  export type BitacoraEstadoUncheckedCreateWithoutAnteriorInput = {
    id?: number
    reqClienteId: number
    estadoNuevo: number
    usuarioId: number
    creadoEn?: Date | string
  }

  export type BitacoraEstadoCreateOrConnectWithoutAnteriorInput = {
    where: BitacoraEstadoWhereUniqueInput
    create: XOR<BitacoraEstadoCreateWithoutAnteriorInput, BitacoraEstadoUncheckedCreateWithoutAnteriorInput>
  }

  export type BitacoraEstadoCreateManyAnteriorInputEnvelope = {
    data: BitacoraEstadoCreateManyAnteriorInput | BitacoraEstadoCreateManyAnteriorInput[]
    skipDuplicates?: boolean
  }

  export type BitacoraEstadoCreateWithoutNuevoInput = {
    creadoEn?: Date | string
    requisito: RequisitoClienteCreateNestedOneWithoutBitacoraInput
    anterior?: EstadoCreateNestedOneWithoutBitacorasAnteriorInput
    usuario: UsuarioCreateNestedOneWithoutBitacorasInput
  }

  export type BitacoraEstadoUncheckedCreateWithoutNuevoInput = {
    id?: number
    reqClienteId: number
    estadoAnterior?: number | null
    usuarioId: number
    creadoEn?: Date | string
  }

  export type BitacoraEstadoCreateOrConnectWithoutNuevoInput = {
    where: BitacoraEstadoWhereUniqueInput
    create: XOR<BitacoraEstadoCreateWithoutNuevoInput, BitacoraEstadoUncheckedCreateWithoutNuevoInput>
  }

  export type BitacoraEstadoCreateManyNuevoInputEnvelope = {
    data: BitacoraEstadoCreateManyNuevoInput | BitacoraEstadoCreateManyNuevoInput[]
    skipDuplicates?: boolean
  }

  export type RequisitoClienteUpsertWithWhereUniqueWithoutEstadoInput = {
    where: RequisitoClienteWhereUniqueInput
    update: XOR<RequisitoClienteUpdateWithoutEstadoInput, RequisitoClienteUncheckedUpdateWithoutEstadoInput>
    create: XOR<RequisitoClienteCreateWithoutEstadoInput, RequisitoClienteUncheckedCreateWithoutEstadoInput>
  }

  export type RequisitoClienteUpdateWithWhereUniqueWithoutEstadoInput = {
    where: RequisitoClienteWhereUniqueInput
    data: XOR<RequisitoClienteUpdateWithoutEstadoInput, RequisitoClienteUncheckedUpdateWithoutEstadoInput>
  }

  export type RequisitoClienteUpdateManyWithWhereWithoutEstadoInput = {
    where: RequisitoClienteScalarWhereInput
    data: XOR<RequisitoClienteUpdateManyMutationInput, RequisitoClienteUncheckedUpdateManyWithoutEstadoInput>
  }

  export type BitacoraEstadoUpsertWithWhereUniqueWithoutAnteriorInput = {
    where: BitacoraEstadoWhereUniqueInput
    update: XOR<BitacoraEstadoUpdateWithoutAnteriorInput, BitacoraEstadoUncheckedUpdateWithoutAnteriorInput>
    create: XOR<BitacoraEstadoCreateWithoutAnteriorInput, BitacoraEstadoUncheckedCreateWithoutAnteriorInput>
  }

  export type BitacoraEstadoUpdateWithWhereUniqueWithoutAnteriorInput = {
    where: BitacoraEstadoWhereUniqueInput
    data: XOR<BitacoraEstadoUpdateWithoutAnteriorInput, BitacoraEstadoUncheckedUpdateWithoutAnteriorInput>
  }

  export type BitacoraEstadoUpdateManyWithWhereWithoutAnteriorInput = {
    where: BitacoraEstadoScalarWhereInput
    data: XOR<BitacoraEstadoUpdateManyMutationInput, BitacoraEstadoUncheckedUpdateManyWithoutAnteriorInput>
  }

  export type BitacoraEstadoUpsertWithWhereUniqueWithoutNuevoInput = {
    where: BitacoraEstadoWhereUniqueInput
    update: XOR<BitacoraEstadoUpdateWithoutNuevoInput, BitacoraEstadoUncheckedUpdateWithoutNuevoInput>
    create: XOR<BitacoraEstadoCreateWithoutNuevoInput, BitacoraEstadoUncheckedCreateWithoutNuevoInput>
  }

  export type BitacoraEstadoUpdateWithWhereUniqueWithoutNuevoInput = {
    where: BitacoraEstadoWhereUniqueInput
    data: XOR<BitacoraEstadoUpdateWithoutNuevoInput, BitacoraEstadoUncheckedUpdateWithoutNuevoInput>
  }

  export type BitacoraEstadoUpdateManyWithWhereWithoutNuevoInput = {
    where: BitacoraEstadoScalarWhereInput
    data: XOR<BitacoraEstadoUpdateManyMutationInput, BitacoraEstadoUncheckedUpdateManyWithoutNuevoInput>
  }

  export type ClienteCreateWithoutRequisitosInput = {
    nombre: string
    nit?: string | null
    direccion?: string | null
    contactoNombre?: string | null
    contactoEmail?: string | null
    contactoTel?: string | null
    creadoEn?: Date | string
    usuarios?: UsuarioClienteCreateNestedManyWithoutClienteInput
  }

  export type ClienteUncheckedCreateWithoutRequisitosInput = {
    id?: number
    nombre: string
    nit?: string | null
    direccion?: string | null
    contactoNombre?: string | null
    contactoEmail?: string | null
    contactoTel?: string | null
    creadoEn?: Date | string
    usuarios?: UsuarioClienteUncheckedCreateNestedManyWithoutClienteInput
  }

  export type ClienteCreateOrConnectWithoutRequisitosInput = {
    where: ClienteWhereUniqueInput
    create: XOR<ClienteCreateWithoutRequisitosInput, ClienteUncheckedCreateWithoutRequisitosInput>
  }

  export type ArticuloCreateWithoutRequisitosClienteInput = {
    numero?: string | null
    titulo?: string | null
    texto?: string | null
    norma: NormaCreateNestedOneWithoutArticulosInput
  }

  export type ArticuloUncheckedCreateWithoutRequisitosClienteInput = {
    id?: number
    normaId: number
    numero?: string | null
    titulo?: string | null
    texto?: string | null
  }

  export type ArticuloCreateOrConnectWithoutRequisitosClienteInput = {
    where: ArticuloWhereUniqueInput
    create: XOR<ArticuloCreateWithoutRequisitosClienteInput, ArticuloUncheckedCreateWithoutRequisitosClienteInput>
  }

  export type EstadoCreateWithoutRequisitosInput = {
    nombre: string
    colorHex?: string | null
    orden?: number | null
    bitacorasAnterior?: BitacoraEstadoCreateNestedManyWithoutAnteriorInput
    bitacorasNuevo?: BitacoraEstadoCreateNestedManyWithoutNuevoInput
  }

  export type EstadoUncheckedCreateWithoutRequisitosInput = {
    id?: number
    nombre: string
    colorHex?: string | null
    orden?: number | null
    bitacorasAnterior?: BitacoraEstadoUncheckedCreateNestedManyWithoutAnteriorInput
    bitacorasNuevo?: BitacoraEstadoUncheckedCreateNestedManyWithoutNuevoInput
  }

  export type EstadoCreateOrConnectWithoutRequisitosInput = {
    where: EstadoWhereUniqueInput
    create: XOR<EstadoCreateWithoutRequisitosInput, EstadoUncheckedCreateWithoutRequisitosInput>
  }

  export type BitacoraEstadoCreateWithoutRequisitoInput = {
    creadoEn?: Date | string
    anterior?: EstadoCreateNestedOneWithoutBitacorasAnteriorInput
    nuevo: EstadoCreateNestedOneWithoutBitacorasNuevoInput
    usuario: UsuarioCreateNestedOneWithoutBitacorasInput
  }

  export type BitacoraEstadoUncheckedCreateWithoutRequisitoInput = {
    id?: number
    estadoAnterior?: number | null
    estadoNuevo: number
    usuarioId: number
    creadoEn?: Date | string
  }

  export type BitacoraEstadoCreateOrConnectWithoutRequisitoInput = {
    where: BitacoraEstadoWhereUniqueInput
    create: XOR<BitacoraEstadoCreateWithoutRequisitoInput, BitacoraEstadoUncheckedCreateWithoutRequisitoInput>
  }

  export type BitacoraEstadoCreateManyRequisitoInputEnvelope = {
    data: BitacoraEstadoCreateManyRequisitoInput | BitacoraEstadoCreateManyRequisitoInput[]
    skipDuplicates?: boolean
  }

  export type ClienteUpsertWithoutRequisitosInput = {
    update: XOR<ClienteUpdateWithoutRequisitosInput, ClienteUncheckedUpdateWithoutRequisitosInput>
    create: XOR<ClienteCreateWithoutRequisitosInput, ClienteUncheckedCreateWithoutRequisitosInput>
    where?: ClienteWhereInput
  }

  export type ClienteUpdateToOneWithWhereWithoutRequisitosInput = {
    where?: ClienteWhereInput
    data: XOR<ClienteUpdateWithoutRequisitosInput, ClienteUncheckedUpdateWithoutRequisitosInput>
  }

  export type ClienteUpdateWithoutRequisitosInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    nit?: NullableStringFieldUpdateOperationsInput | string | null
    direccion?: NullableStringFieldUpdateOperationsInput | string | null
    contactoNombre?: NullableStringFieldUpdateOperationsInput | string | null
    contactoEmail?: NullableStringFieldUpdateOperationsInput | string | null
    contactoTel?: NullableStringFieldUpdateOperationsInput | string | null
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
    usuarios?: UsuarioClienteUpdateManyWithoutClienteNestedInput
  }

  export type ClienteUncheckedUpdateWithoutRequisitosInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    nit?: NullableStringFieldUpdateOperationsInput | string | null
    direccion?: NullableStringFieldUpdateOperationsInput | string | null
    contactoNombre?: NullableStringFieldUpdateOperationsInput | string | null
    contactoEmail?: NullableStringFieldUpdateOperationsInput | string | null
    contactoTel?: NullableStringFieldUpdateOperationsInput | string | null
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
    usuarios?: UsuarioClienteUncheckedUpdateManyWithoutClienteNestedInput
  }

  export type ArticuloUpsertWithoutRequisitosClienteInput = {
    update: XOR<ArticuloUpdateWithoutRequisitosClienteInput, ArticuloUncheckedUpdateWithoutRequisitosClienteInput>
    create: XOR<ArticuloCreateWithoutRequisitosClienteInput, ArticuloUncheckedCreateWithoutRequisitosClienteInput>
    where?: ArticuloWhereInput
  }

  export type ArticuloUpdateToOneWithWhereWithoutRequisitosClienteInput = {
    where?: ArticuloWhereInput
    data: XOR<ArticuloUpdateWithoutRequisitosClienteInput, ArticuloUncheckedUpdateWithoutRequisitosClienteInput>
  }

  export type ArticuloUpdateWithoutRequisitosClienteInput = {
    numero?: NullableStringFieldUpdateOperationsInput | string | null
    titulo?: NullableStringFieldUpdateOperationsInput | string | null
    texto?: NullableStringFieldUpdateOperationsInput | string | null
    norma?: NormaUpdateOneRequiredWithoutArticulosNestedInput
  }

  export type ArticuloUncheckedUpdateWithoutRequisitosClienteInput = {
    id?: IntFieldUpdateOperationsInput | number
    normaId?: IntFieldUpdateOperationsInput | number
    numero?: NullableStringFieldUpdateOperationsInput | string | null
    titulo?: NullableStringFieldUpdateOperationsInput | string | null
    texto?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type EstadoUpsertWithoutRequisitosInput = {
    update: XOR<EstadoUpdateWithoutRequisitosInput, EstadoUncheckedUpdateWithoutRequisitosInput>
    create: XOR<EstadoCreateWithoutRequisitosInput, EstadoUncheckedCreateWithoutRequisitosInput>
    where?: EstadoWhereInput
  }

  export type EstadoUpdateToOneWithWhereWithoutRequisitosInput = {
    where?: EstadoWhereInput
    data: XOR<EstadoUpdateWithoutRequisitosInput, EstadoUncheckedUpdateWithoutRequisitosInput>
  }

  export type EstadoUpdateWithoutRequisitosInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    colorHex?: NullableStringFieldUpdateOperationsInput | string | null
    orden?: NullableIntFieldUpdateOperationsInput | number | null
    bitacorasAnterior?: BitacoraEstadoUpdateManyWithoutAnteriorNestedInput
    bitacorasNuevo?: BitacoraEstadoUpdateManyWithoutNuevoNestedInput
  }

  export type EstadoUncheckedUpdateWithoutRequisitosInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    colorHex?: NullableStringFieldUpdateOperationsInput | string | null
    orden?: NullableIntFieldUpdateOperationsInput | number | null
    bitacorasAnterior?: BitacoraEstadoUncheckedUpdateManyWithoutAnteriorNestedInput
    bitacorasNuevo?: BitacoraEstadoUncheckedUpdateManyWithoutNuevoNestedInput
  }

  export type BitacoraEstadoUpsertWithWhereUniqueWithoutRequisitoInput = {
    where: BitacoraEstadoWhereUniqueInput
    update: XOR<BitacoraEstadoUpdateWithoutRequisitoInput, BitacoraEstadoUncheckedUpdateWithoutRequisitoInput>
    create: XOR<BitacoraEstadoCreateWithoutRequisitoInput, BitacoraEstadoUncheckedCreateWithoutRequisitoInput>
  }

  export type BitacoraEstadoUpdateWithWhereUniqueWithoutRequisitoInput = {
    where: BitacoraEstadoWhereUniqueInput
    data: XOR<BitacoraEstadoUpdateWithoutRequisitoInput, BitacoraEstadoUncheckedUpdateWithoutRequisitoInput>
  }

  export type BitacoraEstadoUpdateManyWithWhereWithoutRequisitoInput = {
    where: BitacoraEstadoScalarWhereInput
    data: XOR<BitacoraEstadoUpdateManyMutationInput, BitacoraEstadoUncheckedUpdateManyWithoutRequisitoInput>
  }

  export type RequisitoClienteCreateWithoutBitacoraInput = {
    nombreDocEntregado?: string | null
    fechaEntrega?: Date | string | null
    evidenciaUrl?: string | null
    observaciones?: string | null
    actualizadoEn?: Date | string
    cliente: ClienteCreateNestedOneWithoutRequisitosInput
    articulo: ArticuloCreateNestedOneWithoutRequisitosClienteInput
    estado?: EstadoCreateNestedOneWithoutRequisitosInput
  }

  export type RequisitoClienteUncheckedCreateWithoutBitacoraInput = {
    id?: number
    clienteId: number
    articuloId: number
    estadoId?: number | null
    nombreDocEntregado?: string | null
    fechaEntrega?: Date | string | null
    evidenciaUrl?: string | null
    observaciones?: string | null
    actualizadoEn?: Date | string
  }

  export type RequisitoClienteCreateOrConnectWithoutBitacoraInput = {
    where: RequisitoClienteWhereUniqueInput
    create: XOR<RequisitoClienteCreateWithoutBitacoraInput, RequisitoClienteUncheckedCreateWithoutBitacoraInput>
  }

  export type EstadoCreateWithoutBitacorasAnteriorInput = {
    nombre: string
    colorHex?: string | null
    orden?: number | null
    requisitos?: RequisitoClienteCreateNestedManyWithoutEstadoInput
    bitacorasNuevo?: BitacoraEstadoCreateNestedManyWithoutNuevoInput
  }

  export type EstadoUncheckedCreateWithoutBitacorasAnteriorInput = {
    id?: number
    nombre: string
    colorHex?: string | null
    orden?: number | null
    requisitos?: RequisitoClienteUncheckedCreateNestedManyWithoutEstadoInput
    bitacorasNuevo?: BitacoraEstadoUncheckedCreateNestedManyWithoutNuevoInput
  }

  export type EstadoCreateOrConnectWithoutBitacorasAnteriorInput = {
    where: EstadoWhereUniqueInput
    create: XOR<EstadoCreateWithoutBitacorasAnteriorInput, EstadoUncheckedCreateWithoutBitacorasAnteriorInput>
  }

  export type EstadoCreateWithoutBitacorasNuevoInput = {
    nombre: string
    colorHex?: string | null
    orden?: number | null
    requisitos?: RequisitoClienteCreateNestedManyWithoutEstadoInput
    bitacorasAnterior?: BitacoraEstadoCreateNestedManyWithoutAnteriorInput
  }

  export type EstadoUncheckedCreateWithoutBitacorasNuevoInput = {
    id?: number
    nombre: string
    colorHex?: string | null
    orden?: number | null
    requisitos?: RequisitoClienteUncheckedCreateNestedManyWithoutEstadoInput
    bitacorasAnterior?: BitacoraEstadoUncheckedCreateNestedManyWithoutAnteriorInput
  }

  export type EstadoCreateOrConnectWithoutBitacorasNuevoInput = {
    where: EstadoWhereUniqueInput
    create: XOR<EstadoCreateWithoutBitacorasNuevoInput, EstadoUncheckedCreateWithoutBitacorasNuevoInput>
  }

  export type UsuarioCreateWithoutBitacorasInput = {
    nombre: string
    email: string
    passwordHash: string
    creadoEn?: Date | string
    rol: RolCreateNestedOneWithoutUsuariosInput
    tokens?: RefreshTokenCreateNestedManyWithoutUsuarioInput
    clientes?: UsuarioClienteCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioUncheckedCreateWithoutBitacorasInput = {
    id?: number
    nombre: string
    email: string
    passwordHash: string
    rolId: number
    creadoEn?: Date | string
    tokens?: RefreshTokenUncheckedCreateNestedManyWithoutUsuarioInput
    clientes?: UsuarioClienteUncheckedCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioCreateOrConnectWithoutBitacorasInput = {
    where: UsuarioWhereUniqueInput
    create: XOR<UsuarioCreateWithoutBitacorasInput, UsuarioUncheckedCreateWithoutBitacorasInput>
  }

  export type RequisitoClienteUpsertWithoutBitacoraInput = {
    update: XOR<RequisitoClienteUpdateWithoutBitacoraInput, RequisitoClienteUncheckedUpdateWithoutBitacoraInput>
    create: XOR<RequisitoClienteCreateWithoutBitacoraInput, RequisitoClienteUncheckedCreateWithoutBitacoraInput>
    where?: RequisitoClienteWhereInput
  }

  export type RequisitoClienteUpdateToOneWithWhereWithoutBitacoraInput = {
    where?: RequisitoClienteWhereInput
    data: XOR<RequisitoClienteUpdateWithoutBitacoraInput, RequisitoClienteUncheckedUpdateWithoutBitacoraInput>
  }

  export type RequisitoClienteUpdateWithoutBitacoraInput = {
    nombreDocEntregado?: NullableStringFieldUpdateOperationsInput | string | null
    fechaEntrega?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    evidenciaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    actualizadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
    cliente?: ClienteUpdateOneRequiredWithoutRequisitosNestedInput
    articulo?: ArticuloUpdateOneRequiredWithoutRequisitosClienteNestedInput
    estado?: EstadoUpdateOneWithoutRequisitosNestedInput
  }

  export type RequisitoClienteUncheckedUpdateWithoutBitacoraInput = {
    id?: IntFieldUpdateOperationsInput | number
    clienteId?: IntFieldUpdateOperationsInput | number
    articuloId?: IntFieldUpdateOperationsInput | number
    estadoId?: NullableIntFieldUpdateOperationsInput | number | null
    nombreDocEntregado?: NullableStringFieldUpdateOperationsInput | string | null
    fechaEntrega?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    evidenciaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    actualizadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EstadoUpsertWithoutBitacorasAnteriorInput = {
    update: XOR<EstadoUpdateWithoutBitacorasAnteriorInput, EstadoUncheckedUpdateWithoutBitacorasAnteriorInput>
    create: XOR<EstadoCreateWithoutBitacorasAnteriorInput, EstadoUncheckedCreateWithoutBitacorasAnteriorInput>
    where?: EstadoWhereInput
  }

  export type EstadoUpdateToOneWithWhereWithoutBitacorasAnteriorInput = {
    where?: EstadoWhereInput
    data: XOR<EstadoUpdateWithoutBitacorasAnteriorInput, EstadoUncheckedUpdateWithoutBitacorasAnteriorInput>
  }

  export type EstadoUpdateWithoutBitacorasAnteriorInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    colorHex?: NullableStringFieldUpdateOperationsInput | string | null
    orden?: NullableIntFieldUpdateOperationsInput | number | null
    requisitos?: RequisitoClienteUpdateManyWithoutEstadoNestedInput
    bitacorasNuevo?: BitacoraEstadoUpdateManyWithoutNuevoNestedInput
  }

  export type EstadoUncheckedUpdateWithoutBitacorasAnteriorInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    colorHex?: NullableStringFieldUpdateOperationsInput | string | null
    orden?: NullableIntFieldUpdateOperationsInput | number | null
    requisitos?: RequisitoClienteUncheckedUpdateManyWithoutEstadoNestedInput
    bitacorasNuevo?: BitacoraEstadoUncheckedUpdateManyWithoutNuevoNestedInput
  }

  export type EstadoUpsertWithoutBitacorasNuevoInput = {
    update: XOR<EstadoUpdateWithoutBitacorasNuevoInput, EstadoUncheckedUpdateWithoutBitacorasNuevoInput>
    create: XOR<EstadoCreateWithoutBitacorasNuevoInput, EstadoUncheckedCreateWithoutBitacorasNuevoInput>
    where?: EstadoWhereInput
  }

  export type EstadoUpdateToOneWithWhereWithoutBitacorasNuevoInput = {
    where?: EstadoWhereInput
    data: XOR<EstadoUpdateWithoutBitacorasNuevoInput, EstadoUncheckedUpdateWithoutBitacorasNuevoInput>
  }

  export type EstadoUpdateWithoutBitacorasNuevoInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    colorHex?: NullableStringFieldUpdateOperationsInput | string | null
    orden?: NullableIntFieldUpdateOperationsInput | number | null
    requisitos?: RequisitoClienteUpdateManyWithoutEstadoNestedInput
    bitacorasAnterior?: BitacoraEstadoUpdateManyWithoutAnteriorNestedInput
  }

  export type EstadoUncheckedUpdateWithoutBitacorasNuevoInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    colorHex?: NullableStringFieldUpdateOperationsInput | string | null
    orden?: NullableIntFieldUpdateOperationsInput | number | null
    requisitos?: RequisitoClienteUncheckedUpdateManyWithoutEstadoNestedInput
    bitacorasAnterior?: BitacoraEstadoUncheckedUpdateManyWithoutAnteriorNestedInput
  }

  export type UsuarioUpsertWithoutBitacorasInput = {
    update: XOR<UsuarioUpdateWithoutBitacorasInput, UsuarioUncheckedUpdateWithoutBitacorasInput>
    create: XOR<UsuarioCreateWithoutBitacorasInput, UsuarioUncheckedCreateWithoutBitacorasInput>
    where?: UsuarioWhereInput
  }

  export type UsuarioUpdateToOneWithWhereWithoutBitacorasInput = {
    where?: UsuarioWhereInput
    data: XOR<UsuarioUpdateWithoutBitacorasInput, UsuarioUncheckedUpdateWithoutBitacorasInput>
  }

  export type UsuarioUpdateWithoutBitacorasInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
    rol?: RolUpdateOneRequiredWithoutUsuariosNestedInput
    tokens?: RefreshTokenUpdateManyWithoutUsuarioNestedInput
    clientes?: UsuarioClienteUpdateManyWithoutUsuarioNestedInput
  }

  export type UsuarioUncheckedUpdateWithoutBitacorasInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    rolId?: IntFieldUpdateOperationsInput | number
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
    tokens?: RefreshTokenUncheckedUpdateManyWithoutUsuarioNestedInput
    clientes?: UsuarioClienteUncheckedUpdateManyWithoutUsuarioNestedInput
  }

  export type UsuarioCreateManyRolInput = {
    id?: number
    nombre: string
    email: string
    passwordHash: string
    creadoEn?: Date | string
  }

  export type UsuarioUpdateWithoutRolInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
    tokens?: RefreshTokenUpdateManyWithoutUsuarioNestedInput
    clientes?: UsuarioClienteUpdateManyWithoutUsuarioNestedInput
    bitacoras?: BitacoraEstadoUpdateManyWithoutUsuarioNestedInput
  }

  export type UsuarioUncheckedUpdateWithoutRolInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
    tokens?: RefreshTokenUncheckedUpdateManyWithoutUsuarioNestedInput
    clientes?: UsuarioClienteUncheckedUpdateManyWithoutUsuarioNestedInput
    bitacoras?: BitacoraEstadoUncheckedUpdateManyWithoutUsuarioNestedInput
  }

  export type UsuarioUncheckedUpdateManyWithoutRolInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RefreshTokenCreateManyUsuarioInput = {
    id?: number
    tokenHash: string
    caducaEn: Date | string
  }

  export type UsuarioClienteCreateManyUsuarioInput = {
    clienteId: number
  }

  export type BitacoraEstadoCreateManyUsuarioInput = {
    id?: number
    reqClienteId: number
    estadoAnterior?: number | null
    estadoNuevo: number
    creadoEn?: Date | string
  }

  export type RefreshTokenUpdateWithoutUsuarioInput = {
    tokenHash?: StringFieldUpdateOperationsInput | string
    caducaEn?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RefreshTokenUncheckedUpdateWithoutUsuarioInput = {
    id?: IntFieldUpdateOperationsInput | number
    tokenHash?: StringFieldUpdateOperationsInput | string
    caducaEn?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RefreshTokenUncheckedUpdateManyWithoutUsuarioInput = {
    id?: IntFieldUpdateOperationsInput | number
    tokenHash?: StringFieldUpdateOperationsInput | string
    caducaEn?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UsuarioClienteUpdateWithoutUsuarioInput = {
    cliente?: ClienteUpdateOneRequiredWithoutUsuariosNestedInput
  }

  export type UsuarioClienteUncheckedUpdateWithoutUsuarioInput = {
    clienteId?: IntFieldUpdateOperationsInput | number
  }

  export type UsuarioClienteUncheckedUpdateManyWithoutUsuarioInput = {
    clienteId?: IntFieldUpdateOperationsInput | number
  }

  export type BitacoraEstadoUpdateWithoutUsuarioInput = {
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
    requisito?: RequisitoClienteUpdateOneRequiredWithoutBitacoraNestedInput
    anterior?: EstadoUpdateOneWithoutBitacorasAnteriorNestedInput
    nuevo?: EstadoUpdateOneRequiredWithoutBitacorasNuevoNestedInput
  }

  export type BitacoraEstadoUncheckedUpdateWithoutUsuarioInput = {
    id?: IntFieldUpdateOperationsInput | number
    reqClienteId?: IntFieldUpdateOperationsInput | number
    estadoAnterior?: NullableIntFieldUpdateOperationsInput | number | null
    estadoNuevo?: IntFieldUpdateOperationsInput | number
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BitacoraEstadoUncheckedUpdateManyWithoutUsuarioInput = {
    id?: IntFieldUpdateOperationsInput | number
    reqClienteId?: IntFieldUpdateOperationsInput | number
    estadoAnterior?: NullableIntFieldUpdateOperationsInput | number | null
    estadoNuevo?: IntFieldUpdateOperationsInput | number
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UsuarioClienteCreateManyClienteInput = {
    usuarioId: number
  }

  export type RequisitoClienteCreateManyClienteInput = {
    id?: number
    articuloId: number
    estadoId?: number | null
    nombreDocEntregado?: string | null
    fechaEntrega?: Date | string | null
    evidenciaUrl?: string | null
    observaciones?: string | null
    actualizadoEn?: Date | string
  }

  export type UsuarioClienteUpdateWithoutClienteInput = {
    usuario?: UsuarioUpdateOneRequiredWithoutClientesNestedInput
  }

  export type UsuarioClienteUncheckedUpdateWithoutClienteInput = {
    usuarioId?: IntFieldUpdateOperationsInput | number
  }

  export type UsuarioClienteUncheckedUpdateManyWithoutClienteInput = {
    usuarioId?: IntFieldUpdateOperationsInput | number
  }

  export type RequisitoClienteUpdateWithoutClienteInput = {
    nombreDocEntregado?: NullableStringFieldUpdateOperationsInput | string | null
    fechaEntrega?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    evidenciaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    actualizadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
    articulo?: ArticuloUpdateOneRequiredWithoutRequisitosClienteNestedInput
    estado?: EstadoUpdateOneWithoutRequisitosNestedInput
    bitacora?: BitacoraEstadoUpdateManyWithoutRequisitoNestedInput
  }

  export type RequisitoClienteUncheckedUpdateWithoutClienteInput = {
    id?: IntFieldUpdateOperationsInput | number
    articuloId?: IntFieldUpdateOperationsInput | number
    estadoId?: NullableIntFieldUpdateOperationsInput | number | null
    nombreDocEntregado?: NullableStringFieldUpdateOperationsInput | string | null
    fechaEntrega?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    evidenciaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    actualizadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
    bitacora?: BitacoraEstadoUncheckedUpdateManyWithoutRequisitoNestedInput
  }

  export type RequisitoClienteUncheckedUpdateManyWithoutClienteInput = {
    id?: IntFieldUpdateOperationsInput | number
    articuloId?: IntFieldUpdateOperationsInput | number
    estadoId?: NullableIntFieldUpdateOperationsInput | number | null
    nombreDocEntregado?: NullableStringFieldUpdateOperationsInput | string | null
    fechaEntrega?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    evidenciaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    actualizadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NormaCreateManyTipoInput = {
    id?: number
    codigo: string
    titulo: string
    descripcion?: string | null
    fechaPublicacion?: Date | string | null
    urlOficial?: string | null
  }

  export type NormaUpdateWithoutTipoInput = {
    codigo?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    fechaPublicacion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    urlOficial?: NullableStringFieldUpdateOperationsInput | string | null
    articulos?: ArticuloUpdateManyWithoutNormaNestedInput
  }

  export type NormaUncheckedUpdateWithoutTipoInput = {
    id?: IntFieldUpdateOperationsInput | number
    codigo?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    fechaPublicacion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    urlOficial?: NullableStringFieldUpdateOperationsInput | string | null
    articulos?: ArticuloUncheckedUpdateManyWithoutNormaNestedInput
  }

  export type NormaUncheckedUpdateManyWithoutTipoInput = {
    id?: IntFieldUpdateOperationsInput | number
    codigo?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    fechaPublicacion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    urlOficial?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ArticuloCreateManyNormaInput = {
    id?: number
    numero?: string | null
    titulo?: string | null
    texto?: string | null
  }

  export type ArticuloUpdateWithoutNormaInput = {
    numero?: NullableStringFieldUpdateOperationsInput | string | null
    titulo?: NullableStringFieldUpdateOperationsInput | string | null
    texto?: NullableStringFieldUpdateOperationsInput | string | null
    requisitosCliente?: RequisitoClienteUpdateManyWithoutArticuloNestedInput
  }

  export type ArticuloUncheckedUpdateWithoutNormaInput = {
    id?: IntFieldUpdateOperationsInput | number
    numero?: NullableStringFieldUpdateOperationsInput | string | null
    titulo?: NullableStringFieldUpdateOperationsInput | string | null
    texto?: NullableStringFieldUpdateOperationsInput | string | null
    requisitosCliente?: RequisitoClienteUncheckedUpdateManyWithoutArticuloNestedInput
  }

  export type ArticuloUncheckedUpdateManyWithoutNormaInput = {
    id?: IntFieldUpdateOperationsInput | number
    numero?: NullableStringFieldUpdateOperationsInput | string | null
    titulo?: NullableStringFieldUpdateOperationsInput | string | null
    texto?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type RequisitoClienteCreateManyArticuloInput = {
    id?: number
    clienteId: number
    estadoId?: number | null
    nombreDocEntregado?: string | null
    fechaEntrega?: Date | string | null
    evidenciaUrl?: string | null
    observaciones?: string | null
    actualizadoEn?: Date | string
  }

  export type RequisitoClienteUpdateWithoutArticuloInput = {
    nombreDocEntregado?: NullableStringFieldUpdateOperationsInput | string | null
    fechaEntrega?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    evidenciaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    actualizadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
    cliente?: ClienteUpdateOneRequiredWithoutRequisitosNestedInput
    estado?: EstadoUpdateOneWithoutRequisitosNestedInput
    bitacora?: BitacoraEstadoUpdateManyWithoutRequisitoNestedInput
  }

  export type RequisitoClienteUncheckedUpdateWithoutArticuloInput = {
    id?: IntFieldUpdateOperationsInput | number
    clienteId?: IntFieldUpdateOperationsInput | number
    estadoId?: NullableIntFieldUpdateOperationsInput | number | null
    nombreDocEntregado?: NullableStringFieldUpdateOperationsInput | string | null
    fechaEntrega?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    evidenciaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    actualizadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
    bitacora?: BitacoraEstadoUncheckedUpdateManyWithoutRequisitoNestedInput
  }

  export type RequisitoClienteUncheckedUpdateManyWithoutArticuloInput = {
    id?: IntFieldUpdateOperationsInput | number
    clienteId?: IntFieldUpdateOperationsInput | number
    estadoId?: NullableIntFieldUpdateOperationsInput | number | null
    nombreDocEntregado?: NullableStringFieldUpdateOperationsInput | string | null
    fechaEntrega?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    evidenciaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    actualizadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RequisitoClienteCreateManyEstadoInput = {
    id?: number
    clienteId: number
    articuloId: number
    nombreDocEntregado?: string | null
    fechaEntrega?: Date | string | null
    evidenciaUrl?: string | null
    observaciones?: string | null
    actualizadoEn?: Date | string
  }

  export type BitacoraEstadoCreateManyAnteriorInput = {
    id?: number
    reqClienteId: number
    estadoNuevo: number
    usuarioId: number
    creadoEn?: Date | string
  }

  export type BitacoraEstadoCreateManyNuevoInput = {
    id?: number
    reqClienteId: number
    estadoAnterior?: number | null
    usuarioId: number
    creadoEn?: Date | string
  }

  export type RequisitoClienteUpdateWithoutEstadoInput = {
    nombreDocEntregado?: NullableStringFieldUpdateOperationsInput | string | null
    fechaEntrega?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    evidenciaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    actualizadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
    cliente?: ClienteUpdateOneRequiredWithoutRequisitosNestedInput
    articulo?: ArticuloUpdateOneRequiredWithoutRequisitosClienteNestedInput
    bitacora?: BitacoraEstadoUpdateManyWithoutRequisitoNestedInput
  }

  export type RequisitoClienteUncheckedUpdateWithoutEstadoInput = {
    id?: IntFieldUpdateOperationsInput | number
    clienteId?: IntFieldUpdateOperationsInput | number
    articuloId?: IntFieldUpdateOperationsInput | number
    nombreDocEntregado?: NullableStringFieldUpdateOperationsInput | string | null
    fechaEntrega?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    evidenciaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    actualizadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
    bitacora?: BitacoraEstadoUncheckedUpdateManyWithoutRequisitoNestedInput
  }

  export type RequisitoClienteUncheckedUpdateManyWithoutEstadoInput = {
    id?: IntFieldUpdateOperationsInput | number
    clienteId?: IntFieldUpdateOperationsInput | number
    articuloId?: IntFieldUpdateOperationsInput | number
    nombreDocEntregado?: NullableStringFieldUpdateOperationsInput | string | null
    fechaEntrega?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    evidenciaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    actualizadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BitacoraEstadoUpdateWithoutAnteriorInput = {
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
    requisito?: RequisitoClienteUpdateOneRequiredWithoutBitacoraNestedInput
    nuevo?: EstadoUpdateOneRequiredWithoutBitacorasNuevoNestedInput
    usuario?: UsuarioUpdateOneRequiredWithoutBitacorasNestedInput
  }

  export type BitacoraEstadoUncheckedUpdateWithoutAnteriorInput = {
    id?: IntFieldUpdateOperationsInput | number
    reqClienteId?: IntFieldUpdateOperationsInput | number
    estadoNuevo?: IntFieldUpdateOperationsInput | number
    usuarioId?: IntFieldUpdateOperationsInput | number
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BitacoraEstadoUncheckedUpdateManyWithoutAnteriorInput = {
    id?: IntFieldUpdateOperationsInput | number
    reqClienteId?: IntFieldUpdateOperationsInput | number
    estadoNuevo?: IntFieldUpdateOperationsInput | number
    usuarioId?: IntFieldUpdateOperationsInput | number
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BitacoraEstadoUpdateWithoutNuevoInput = {
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
    requisito?: RequisitoClienteUpdateOneRequiredWithoutBitacoraNestedInput
    anterior?: EstadoUpdateOneWithoutBitacorasAnteriorNestedInput
    usuario?: UsuarioUpdateOneRequiredWithoutBitacorasNestedInput
  }

  export type BitacoraEstadoUncheckedUpdateWithoutNuevoInput = {
    id?: IntFieldUpdateOperationsInput | number
    reqClienteId?: IntFieldUpdateOperationsInput | number
    estadoAnterior?: NullableIntFieldUpdateOperationsInput | number | null
    usuarioId?: IntFieldUpdateOperationsInput | number
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BitacoraEstadoUncheckedUpdateManyWithoutNuevoInput = {
    id?: IntFieldUpdateOperationsInput | number
    reqClienteId?: IntFieldUpdateOperationsInput | number
    estadoAnterior?: NullableIntFieldUpdateOperationsInput | number | null
    usuarioId?: IntFieldUpdateOperationsInput | number
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BitacoraEstadoCreateManyRequisitoInput = {
    id?: number
    estadoAnterior?: number | null
    estadoNuevo: number
    usuarioId: number
    creadoEn?: Date | string
  }

  export type BitacoraEstadoUpdateWithoutRequisitoInput = {
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
    anterior?: EstadoUpdateOneWithoutBitacorasAnteriorNestedInput
    nuevo?: EstadoUpdateOneRequiredWithoutBitacorasNuevoNestedInput
    usuario?: UsuarioUpdateOneRequiredWithoutBitacorasNestedInput
  }

  export type BitacoraEstadoUncheckedUpdateWithoutRequisitoInput = {
    id?: IntFieldUpdateOperationsInput | number
    estadoAnterior?: NullableIntFieldUpdateOperationsInput | number | null
    estadoNuevo?: IntFieldUpdateOperationsInput | number
    usuarioId?: IntFieldUpdateOperationsInput | number
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BitacoraEstadoUncheckedUpdateManyWithoutRequisitoInput = {
    id?: IntFieldUpdateOperationsInput | number
    estadoAnterior?: NullableIntFieldUpdateOperationsInput | number | null
    estadoNuevo?: IntFieldUpdateOperationsInput | number
    usuarioId?: IntFieldUpdateOperationsInput | number
    creadoEn?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}