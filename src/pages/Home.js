import React from "react";

function Home({ profile }) {
  return (
    <div>
      <h2>Home Page</h2>

      <h3>Name: {profile.name}</h3>
      <p>Bio: {profile.bio}</p>
    </div>
  );
}

export default Home;
