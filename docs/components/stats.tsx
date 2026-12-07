import graphqlFetcher from "../lib/fetchers/graphqlFetcher";

type Labels = {
  books: string;
  characters: string;
  movies: string;
  potions: string;
  spells: string;
};

const query = `
  {
    books { totalCount }
    characters { totalCount }
    spells { totalCount }
    potions { totalCount }
    movies { totalCount }
  }
`;

export async function Stats({ labels }: { labels: Labels }) {
  const result = await graphqlFetcher(query);
  const data = result?.data ?? {};
  const rows = (["books", "characters", "movies", "potions", "spells"] as const).map((key) => ({
    key,
    label: labels[key],
    count: data[key]?.totalCount,
  }));

  return (
    <table>
      <tbody>
        {rows.map(({ key, label, count }) => (
          <tr key={key}>
            <td>{label}</td>
            <td>{count}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
