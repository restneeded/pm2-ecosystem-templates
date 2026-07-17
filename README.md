# pm2 ecosystem templates

Copy paste PM2 configs for Node apps that actually stay up: API + dashboard pairs, static builds, memory caps, and env separation.

By [restneeded](https://github.com/restneeded).

## Templates

| File | Pattern |
| --- | --- |
| `ecosystem.api-dashboard.cjs` | Express API + Next/Vite dashboard |
| `ecosystem.single-node.cjs` | One Node process (Socket.IO game, bot) |
| `ecosystem.cluster.cjs` | Cluster mode API |
| `scripts/deploy.sh` | build → restart → save skeleton |

## Usage

```sh
cp ecosystem.single-node.cjs /opt/myapp/ecosystem.config.cjs
# edit name, cwd, PORT, env
pm2 start ecosystem.config.cjs
pm2 save
pm2 startup
```

## Habits that save you

- Bind APIs to `127.0.0.1` and put nginx in front.
- Set `max_memory_restart` so a leak does not OOM the box.
- Keep secrets in the server env or a root owned `.env`, never in git.
- After deploys: `pm2 restart <name> --update-env` then hit `/healthz`.

## License

MIT.
