## Zufällige Strings erstellen

```bash
openssl rand -base64 64


```

## controller

```ts
import type { Request, Response, NextFunction } from "express";
import CreateHttpError from "http-errors";
import { readAllUsers, writeAllUsers } from "../services/db";
import type { User } from "../types/user";

export const createUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {};

export const loginUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {};
```
