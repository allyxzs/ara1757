.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1757 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1757 demo
grafico:
	./bin/ara1757 grafico assets/grafico.svg
serve:
	./bin/ara1757 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1757 grafico /tmp/ara1757-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1757-grafico-check.svg
	./bin/ara1757 demo > /dev/null
	./bin/ara1757 plan exemplo/snow.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
