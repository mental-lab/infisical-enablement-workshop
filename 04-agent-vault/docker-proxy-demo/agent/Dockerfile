FROM node:20-alpine

RUN apk add --no-cache ca-certificates curl

WORKDIR /app

# Example: a tiny script that would call an API through the proxy
COPY agent.js .

# In a real demo you would install Claude Code, a custom agent, etc.
# RUN npm install -g @anthropic-ai/claude-code

USER node

ENTRYPOINT ["node", "agent.js"]
