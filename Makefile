download-openapi-spec-file:
	@echo "Download the OpenAPI spec file from the PrimeAGApp API"
	curl -o ./backend-api.openapi.json http://localhost:8000/openapi.json
	yarn prettier --write ./backend-api.openapi.json

find-schemas-missing:
	@echo "Find all components.schemas missing the x-schema-id property"
	@jq -r '.components.schemas | to_entries[] | select(.value["x-schema-id"] == null) | .key' ./backend-api.openapi.json

download-and-codegen:
	make download-openapi-spec-file
	yarn codegen:sdk
	yarn format:prettier
