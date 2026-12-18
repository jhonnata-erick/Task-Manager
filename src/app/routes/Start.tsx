import { useEffect } from "react";
import { useNavigate } from "react-router";
import getDBfromLocalStorage from "../../utils/GetDatabase";
import AnchorButton from "../../components/ui/button/navButton";

export default function Start() {
  const navigate = useNavigate();
  useEffect(() => {
    try {
      const workspace = getDBfromLocalStorage();
      if (workspace)
        navigate(
          `/app/${Object.values(workspace.projects)[0].id}/board/overview`,
        );
    } catch (error) {
      console.log(error);
    }
  }, [navigate]);
  return (
    <main>
      <h1>Start Page</h1>
      <AnchorButton to="/createWorkspace">Get Started</AnchorButton>
    </main>
  );
}
