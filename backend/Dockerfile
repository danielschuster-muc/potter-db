FROM ruby:3.4.13-slim-bookworm AS base
WORKDIR /app

# Build tools are only needed to compile native gems (pg, nokogiri, ...)
FROM base AS build
RUN apt-get update -qq && \
    apt-get install -y --no-install-recommends build-essential libpq-dev libyaml-dev git pkg-config && \
    rm -rf /var/lib/apt/lists/*
COPY Gemfile Gemfile.lock ./

# Development image with all gem groups (used by compose.dev.yml)
FROM build AS builder
RUN bundle install --jobs 4 --retry 3
COPY . .

# Production gems only
FROM build AS prod-gems
ENV BUNDLE_WITHOUT="development:test"
RUN bundle install --jobs 4 --retry 3

# Production image: runtime libraries, production gems and app code, no build tools
FROM base AS production
RUN apt-get update -qq && \
    apt-get install -y --no-install-recommends libpq5 && \
    rm -rf /var/lib/apt/lists/*
COPY --from=prod-gems /usr/local/bundle /usr/local/bundle
COPY . .

ENV RAILS_ENV=production \
    BUNDLE_WITHOUT="development:test" \
    RAILS_LOG_TO_STDOUT=true \
    RAILS_SERVE_STATIC_FILES=true

EXPOSE 3000

CMD ["/bin/sh", "-c", "rm -f tmp/pids/server.pid && bundle exec rails db:migrate && bundle exec puma -C config/puma.rb"]
