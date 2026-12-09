require 'rails_helper'

RSpec.describe "Filtering by image" do
  {
    books: :cover,
    characters: :image,
    movies: :poster,
    potions: :image,
    spells: :image
  }.each do |resource, field|
    describe "GET /v1/#{resource}" do
      let(:factory) { resource.to_s.singularize.to_sym }
      let(:slugs) do
        get "/v1/#{resource}", params: { filter: filter }
        # parsed_body doesn't parse the JSON:API content type (application/vnd.api+json)
        JSON.parse(response.body)["data"].map { |record| record["attributes"]["slug"] } # rubocop:disable Rails/ResponseParsedBody
      end

      before do
        create(factory, slug: "with-#{field}", field => "https://example.com/#{field}.jpg")
        create(factory, slug: "without-#{field}", field => nil)
      end

      context "with #{field}_present" do
        let(:filter) { { "#{field}_present": true } }

        it "returns only records with #{field}" do
          expect(slugs).to eq(["with-#{field}"])
        end
      end

      context "with #{field}_null" do
        let(:filter) { { "#{field}_null": true } }

        it "returns only records without #{field}" do
          expect(slugs).to eq(["without-#{field}"])
        end
      end
    end
  end
end
