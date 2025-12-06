import { Cpu, Mail, Github, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="border-t border-border/50 bg-card/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-accent">
                <Cpu className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-xl text-foreground">
                TVR
              </span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-md">
              Traceability Validation and Recovery — Une approche innovante 
              combinant l'intelligence artificielle et l'ingénierie système 
              pour automatiser la traçabilité des exigences automobiles.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">
              Explorer
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/traceability" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  Traçabilité
                </Link>
              </li>
              <li>
                <Link to="/llm-rag" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  LLM & RAG
                </Link>
              </li>
              <li>
                <Link to="/tvr-method" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  Méthode TVR
                </Link>
              </li>
              <li>
                <Link to="/use-cases" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  Cas d'usage
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">
              Contact
            </h4>
            <div className="space-y-3">
              <a 
                href="mailto:contact@tvr-project.com" 
                className="flex items-center gap-2 text-muted-foreground hover:text-primary text-sm transition-colors"
              >
                <Mail className="w-4 h-4" />
                contact@tvr-project.com
              </a>
              <div className="flex gap-3 pt-2">
                <a 
                  href="#" 
                  className="p-2 rounded-lg bg-secondary hover:bg-primary/20 transition-colors"
                >
                  <Github className="w-4 h-4 text-muted-foreground" />
                </a>
                <a 
                  href="#" 
                  className="p-2 rounded-lg bg-secondary hover:bg-primary/20 transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-muted-foreground" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border/50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-sm">
              © 2025 TVR Project. Concept développé par{" "}
              <span className="text-primary font-medium">Bergaoui Oula</span> &{" "}
              <span className="text-primary font-medium">Abidi Nada</span>
            </p>
            <p className="text-muted-foreground text-xs">
              Plateforme éducative sur l'IA appliquée à l'ingénierie automobile
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
