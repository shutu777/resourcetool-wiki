import { defineClientConfig } from "vuepress/client";
import HomePage from "./components/HomePage.vue";
import "./styles/index.css";

export default defineClientConfig({
  enhance({ app }) {
    app.component("HomePage", HomePage);
  },
});
