type ArticleCardProps = {
  publication: string;
  title: string;
  summary: string;
};

const ArticleCard = ({ publication, title, summary }: ArticleCardProps) => {
  return (
    <div className="flex flex-col gap-2 p-4 border-b border-border">
      <h3 className="text-lg font-bold">{publication}</h3>
      <h2 className="text-xl font-semibold">{title}</h2>
      <p>{summary}</p>
    </div>
  );
};

export default ArticleCard;
