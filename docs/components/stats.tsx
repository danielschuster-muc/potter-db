import { Table } from "nextra/components";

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
    <Table>
      <tbody>
        {rows.map(({ key, label, count }) => (
          <Table.Tr key={key}>
            <Table.Td>{label}</Table.Td>
            <Table.Td>{count}</Table.Td>
          </Table.Tr>
        ))}
      </tbody>
    </Table>
  );
}
