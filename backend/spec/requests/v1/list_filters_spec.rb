require 'rails_helper'

RSpec.describe "Filtering by list attributes" do
  def slugs_for(path, filter)
    get path, params: { filter: }
    expect(response).to have_http_status(:ok)
    # parsed_body doesn't parse the JSON:API content type (application/vnd.api+json)
    JSON.parse(response.body)["data"].map { |record| record["attributes"]["slug"] } # rubocop:disable Rails/ResponseParsedBody
  end

  describe "GET /v1/movies" do
    before do
      create(:movie, slug: "chamber", directors: ["Chris Columbus"], distributors: ["Warner Bros."])
      create(:movie, slug: "azkaban", directors: ["Alfonso Cuarón"], distributors: [])
    end

    it "filters directors by a part of any entry" do
      expect(slugs_for("/v1/movies", { directors_cont: "columbus" })).to eq(["chamber"])
    end

    it "filters distributors" do
      expect(slugs_for("/v1/movies", { distributors_cont: "Warner" })).to eq(["chamber"])
    end

    it "filters by empty lists" do
      expect(slugs_for("/v1/movies", { distributors_blank: true })).to eq(["azkaban"])
    end
  end

  describe "GET /v1/characters" do
    before do
      create(:character, slug: "harry-potter", name: "Harry Potter",
                         alias_names: ["The Boy Who Lived", "The Chosen One"],
                         jobs: ["Head of the Auror Office"], wands: [])
      create(:character, slug: "ron-weasley", name: "Ron Weasley", alias_names: ["Won-Won"], jobs: ["Auror"],
                         wands: ["14\", ash, unicorn hair"])
      create(:character, slug: "dobby", name: "Dobby", alias_names: [], jobs: [], wands: [])
    end

    it "filters alias_names by any entry" do
      expect(slugs_for("/v1/characters", { alias_names_cont: "Chosen" })).to eq(["harry-potter"])
    end

    it "matches several records" do
      expect(slugs_for("/v1/characters", { jobs_cont: "auror" })).to eq(%w[harry-potter ron-weasley])
    end

    it "filters by filled lists" do
      expect(slugs_for("/v1/characters", { wands_present: true })).to eq(["ron-weasley"])
    end

    it "filters by empty lists" do
      expect(slugs_for("/v1/characters", { alias_names_blank: true })).to eq(["dobby"])
    end
  end
end
