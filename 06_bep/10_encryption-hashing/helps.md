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

## Regulärer Ausdruck

### Links

### Wie sieht eine Email aus?

```ts
hallo@test.de
\w+ @ \w+ \. \w+

// Standard-Regex zur E-Mail-Prüfung
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
 

- [Regex Tutorial Deutsch - Regex einfach erklärt! (regex101, regex Tester, Python, Javascript etc.)](https://www.youtube.com/watch?v=0VZKhdD6FZk&t=460s)
```
