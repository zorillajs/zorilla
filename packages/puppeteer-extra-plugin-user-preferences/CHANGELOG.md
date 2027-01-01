# @zorilla/puppeteer-extra-plugin-user-preferences

## 2.0.2

### Patch Changes

- [#162](https://github.com/zorillajs/zorilla/pull/162) [`2fb08e5`](https://github.com/zorillajs/zorilla/commit/2fb08e58693a818c10373ae34fb111b244ada41a) Thanks [@JustinBeckwith](https://github.com/JustinBeckwith)! - Read plugin preferences when writing each profile so registering user-data-dir first cannot drop or reuse contributions. Preserve user-first array order alongside explicit scalar precedence.

- [#153](https://github.com/zorillajs/zorilla/pull/153) [`594b056`](https://github.com/zorillajs/zorilla/commit/594b0564fab42db306111c80ce33c91df5ea3bb4) Thanks [@kissifrot](https://github.com/kissifrot)! - Give explicit user settings precedence over conflicting scalar preferences contributed by plugins.
- Updated dependencies []:
  - @zorilla/playwright-extra@2.0.0

## 2.0.1

### Patch Changes

- [#129](https://github.com/zorillajs/zorilla/pull/129) [`152bd6d`](https://github.com/zorillajs/zorilla/commit/152bd6d431d6ab53effc1bfaaa41ab8bc031113e) Thanks [@JustinBeckwith](https://github.com/JustinBeckwith)! - Use the scoped Zorilla framework packages for optional plugin peer dependencies so
  package managers do not install the upstream `puppeteer-extra` or
  `playwright-extra` packages.
- Updated dependencies [[`152bd6d`](https://github.com/zorillajs/zorilla/commit/152bd6d431d6ab53effc1bfaaa41ab8bc031113e), [`2d35891`](https://github.com/zorillajs/zorilla/commit/2d35891f07b8d72831197db8d1e411fc3d17d835)]:
  - @zorilla/puppeteer-extra-plugin@2.0.1
  - @zorilla/puppeteer-extra-plugin-user-data-dir@2.0.1
  - @zorilla/puppeteer-extra@2.0.2
  - @zorilla/playwright-extra@2.0.0

## 2.0.0

### Major Changes

- [#104](https://github.com/zorillajs/zorilla/pull/104) [`bdc2f6d`](https://github.com/zorillajs/zorilla/commit/bdc2f6dae9710448b78f092bcd5ce3e526c65650) Thanks [@JustinBeckwith](https://github.com/JustinBeckwith)! - Drop support for Node.js 20 and require Node.js 22 or newer.

### Patch Changes

- Updated dependencies [[`bdc2f6d`](https://github.com/zorillajs/zorilla/commit/bdc2f6dae9710448b78f092bcd5ce3e526c65650), [`7df2df0`](https://github.com/zorillajs/zorilla/commit/7df2df0a586c69c3958c2fd3941f2b402cdcc448)]:
  - @zorilla/puppeteer-extra-plugin@2.0.0
  - @zorilla/puppeteer-extra-plugin-user-data-dir@2.0.0

## 1.0.2

### Patch Changes

- Updated dependencies [[`4c37634`](https://github.com/zorillajs/zorilla/commit/4c37634704c8f412e97d90a54d810cbd6aa38c42)]:
  - @zorilla/puppeteer-extra-plugin@1.0.2
  - @zorilla/puppeteer-extra-plugin-user-data-dir@1.0.2

## 1.0.1

### Patch Changes

- [#11](https://github.com/zorillajs/zorilla/pull/11) [`e03e017`](https://github.com/zorillajs/zorilla/commit/e03e017bdff78d16d4f01289a0e1054d2edee0b4) Thanks [@JustinBeckwith](https://github.com/JustinBeckwith)! - Basic misc fixes to get the project functional.

- Updated dependencies [[`e03e017`](https://github.com/zorillajs/zorilla/commit/e03e017bdff78d16d4f01289a0e1054d2edee0b4)]:
  - @zorilla/puppeteer-extra-plugin@1.0.1
  - @zorilla/puppeteer-extra-plugin-user-data-dir@1.0.1
