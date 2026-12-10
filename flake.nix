{
  description = "http.nix — shareable Nix reactions, built with Hugo";

  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";

  outputs = { self, nixpkgs }:
    let
      systems = [ "x86_64-linux" "aarch64-linux" "x86_64-darwin" "aarch64-darwin" ];
      forAllSystems = nixpkgs.lib.genAttrs systems;
    in {
      packages = forAllSystems (system:
        let pkgs = nixpkgs.legacyPackages.${system};
        in {
          default = pkgs.stdenvNoCC.mkDerivation {
            pname = "http-nix";
            version = "0.1.0";
            src = self;
            nativeBuildInputs = [ pkgs.hugo ];
            buildPhase = ''
              runHook preBuild
              hugo --minify --panicOnWarning
              runHook postBuild
            '';
            installPhase = ''
              runHook preInstall
              mkdir -p "$out"
              cp -r public/. "$out/"
              runHook postInstall
            '';
          };
        });

      checks = forAllSystems (system: {
        site = self.packages.${system}.default;
      });

      devShells = forAllSystems (system:
        let pkgs = nixpkgs.legacyPackages.${system};
        in {
          default = pkgs.mkShellNoCC {
            packages = [ pkgs.hugo pkgs.imagemagick pkgs.dejavu_fonts ];
          };
        });
    };
}
