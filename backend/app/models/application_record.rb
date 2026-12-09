class ApplicationRecord < ActiveRecord::Base
  self.abstract_class = true

  # Postgres array columns can't be searched with ransack's text matchers (ILIKE on text[] raises).
  # Expose them to ransack as one string with the entries joined by newlines, so e.g. filter[jobs_cont]=Auror
  # matches records where any entry contains "Auror", and _present / _blank distinguish empty from filled lists.
  def self.ransackable_arrays(*columns)
    columns.each do |column|
      ransacker(column, type: :string) do |parent|
        Arel::Nodes::NamedFunction.new("array_to_string", [parent.table[column], Arel::Nodes.build_quoted("\n")])
      end
    end
  end
end
