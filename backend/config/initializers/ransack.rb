# Keep text filters case-insensitive, as they were before Ransack 6.
#
# Up to Ransack 5, every LIKE-based predicate (cont, start, end, matches and their not_ / _any / _all forms) ran as
# ILIKE on PostgreSQL, so filter[name_cont]=weasley found "Ron Weasley". Ransack 6 made them case-sensitive and left
# only the i_ predicates case-insensitive, which would silently change results for existing API clients.
# spec/requests/v1/case_insensitive_filters_spec.rb fails if a Ransack update breaks this.
Rails.application.config.after_initialize do
  Ransack.predicates.keys.each do |name|
    predicate = Ransack.predicates[name]
    next unless predicate.arel_predicate.to_s.start_with?("matches", "does_not_match")

    predicate.instance_variable_set(:@case_insensitive, true)
  end
end
