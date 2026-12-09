require 'rails_helper'

# Text filters were case-insensitive before Ransack 6; config/initializers/ransack.rb keeps them that way.
RSpec.describe "Case-insensitive text filters" do
  def slugs_for(filter)
    get "/v1/characters", params: { filter: }
    # parsed_body doesn't parse the JSON:API content type (application/vnd.api+json)
    JSON.parse(response.body)["data"].map { |record| record["attributes"]["slug"] } # rubocop:disable Rails/ResponseParsedBody
  end

  before do
    create(:character, slug: "ron-weasley", name: "Ron Weasley")
    create(:character, slug: "harry-potter", name: "Harry Potter")
  end

  {
    name_cont: "weasley",
    name_start: "RON",
    name_end: "WEASLEY",
    name_cont_any: "weasley",
    name_matches: "ron%"
  }.each do |predicate, value|
    it "ignores case for #{predicate}" do
      expect(slugs_for({ predicate => value })).to eq(["ron-weasley"])
    end
  end

  it "ignores case for not_cont" do
    expect(slugs_for({ name_not_cont: "WEASLEY" })).to eq(["harry-potter"])
  end

  it "keeps eq exact" do
    expect(slugs_for({ name_eq: "ron weasley" })).to eq([])
  end
end
