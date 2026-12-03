import { AsyncLocalStorage } from 'node:async_hooks';
import type { Request, Response, NextFunction } from 'express';
import { printGroup, type QueryLog } from './queryLogger';

type Ctx = {
  method: string;
  url: string;
  id: string;
  start: Date;
  queries: QueryLog[];
};

export const requestContext = new AsyncLocalStorage<Ctx>();

export const requestContextMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const ctx: Ctx = {
    method: req.method,
    url: req.originalUrl,
    id: Math.random().toString(36).slice(2, 6),
    start: new Date(),
    queries: [],
  };

  res.on('finish', () => {
    // setImmediate กัน query event ที่ยังค้างมาไม่ทัน
    setImmediate(() => {
      if (ctx.queries.length === 0) return; // request ที่ไม่แตะ DB ไม่ต้องแสดง
      printGroup(
        {
          method: ctx.method,
          url: ctx.url,
          id: ctx.id,
          status: res.statusCode,
          totalMs: Date.now() - ctx.start.getTime(),
          start: ctx.start,
        },
        ctx.queries,
      );
    });
  });

  requestContext.run(ctx, next);
};