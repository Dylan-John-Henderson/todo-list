function AboutPage() {
  return (
    <div>
      <h2>About My Tasks</h2>
      <p>
        My Tasks is a simple todo app for keeping track of what you need to
        get done. Sign in to see your list, add new tasks and check them off as
        you finish them.
      </p>

      <section>
        <h3>Features</h3>
        <ul>
          <li>Add, edit and complete todos</li>
          <li>Search todos by title and sort by date or title</li>
          <li>Filter by all, active or completed todos</li>
          <li>Filters and page number are kept in the URL, so you can bookmark them</li>
          <li>Profile page with your todo statistics</li>
          <li>Protected pages that require you to log in</li>
        </ul>
      </section>

      <section>
        <h3>Technologies Used</h3>
        <ul>
          <li>React</li>
          <li>React Router</li>
          <li>Vite</li>
        </ul>
      </section>
    </div>
  );
}

export default AboutPage;
