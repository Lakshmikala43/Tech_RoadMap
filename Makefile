.PHONY: install start test build docker-build docker-run clean

install:
	npm install

start:
	node server.js

test:
	npm test

build:
	npm run build

docker-build:
	docker build -t fresher-engineer-roadmap:latest .

docker-run:
	docker run -p 3000:3000 fresher-engineer-roadmap:latest

clean:
	rm -rf node_modules coverage
