const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-gray-800 border-t border-gray-700  py-4">
      <div className="container-app mx-auto text-center">
        <p className="text-sm text-gray-400">
          &copy;  DevBills {currentYear}.Desenvolvido por <strong>Julio Cesar Hoffmann</strong>
          <br />com   <strong>TypeScript  </strong> & <strong>React</strong>. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
