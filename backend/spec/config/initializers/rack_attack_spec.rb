require 'rails_helper'

RSpec.describe "Rack::Attack", type: :request do
  include ActiveSupport::Testing::TimeHelpers

  def app
    Rails.application
  end

  before do
    # Enable Rack::Attack for this test
    Rack::Attack.enabled = true
    Rack::Attack.reset!
  end

  after do
    Rack::Attack.enabled = false
  end

  describe "GET /" do
    let(:limit) { 900 }
    let(:headers) { { "REMOTE_ADDR" => "1.2.3.4" } }

    context "when number of requests <= limit" do
      it "does not change the request status" do
        limit.times do
          get(root_path, headers:)
          expect(response).to have_http_status(:ok)
        end
      end
    end

    context "when number of requests > limit" do
      before do
        freeze_time
        limit.times { get(root_path, headers:) }
      end

      after { unfreeze_time }

      it "changes the request status to 429" do
        get(root_path, headers:)

        expect(response).to have_http_status(:too_many_requests)
        expect(response.headers["RateLimit-Remaining"]).to eq("0")
      end

      it "only limits the IP that exceeded the limit" do
        get root_path, headers: { "REMOTE_ADDR" => "5.6.7.8" }

        expect(response).to have_http_status(:ok)
      end

      it "allows requests again after the period" do
        travel 1.hour
        get(root_path, headers:)

        expect(response).to have_http_status(:ok)
      end
    end
  end
end
