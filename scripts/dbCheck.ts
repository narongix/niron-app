#!/usr/bin/env ts-node
import 'dotenv-flow/config';
import db from '../src/db';


;(async () => {
  try {
    // no generics here:
    const raw = await db.raw('SELECT 1+1 AS result');

    // cast to the shape you know it has:
    const { rows } = raw as { rows: Array<{ result: number }> };
    console.log(`✅ [${process.env.NODE_ENV}] DB OK →`, rows[0].result);
    process.exit(0);
  } catch (err: any) {
    console.error(`❌ [${process.env.NODE_ENV}] DB FAILED:`, err.message);
    process.exit(1);
  } finally {
    await db.destroy();
  }
})();
