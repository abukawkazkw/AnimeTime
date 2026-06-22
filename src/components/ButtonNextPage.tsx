interface ButtonNextPageProps {
  onClick: () => void;

}

const ButtonNextPage = ({ onClick, }: ButtonNextPageProps) => {
  

  return (
    <button 
      className="button_next_page"
      onClick={onClick}

    >
    Дальше
    </button>
  );
};

export default ButtonNextPage;