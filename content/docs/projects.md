Any folder can be a ticketbooth project. It does not need git or a particular language, and it can be a design folder or a book as easily as an app.

## What the app detects

It reads common manifest files, a few folders deep, to show what a project is built with.

| Found | Shown as |
| --- | --- |
| `package.json` | React, Next.js, Vue, Nuxt, Svelte, Angular, Astro, Medusa, Electron, Tauri, React Native, Expo, TypeScript or JavaScript |
| `pubspec.yaml` | Flutter or Dart |
| Xcode project, `Package.swift` | Swift |
| Gradle, `pom.xml` | Kotlin or Java |
| `pyproject.toml`, `requirements.txt`, `setup.py`, `Pipfile` | Python |
| `go.mod`, `Cargo.toml` | Go, Rust |
| `Gemfile`, `composer.json` | Ruby, PHP |
| `.csproj`, `.sln` | .NET |
| `mix.exs`, `CMakeLists.txt` | Elixir, C/C++ |
| Unity or Godot project files | Unity, Godot |

Platforms (iOS, Android, Web, macOS, Windows, Linux) are worked out from the same files. A project that is not recognised works the same, without the badges.

## Icons

The app looks for the project's own icon, such as an app icon set, `icon.png` or a favicon.

## Documents

Markdown and PDF files are listed on the Info tab and sorted into PRD, Architecture, UI spec, Specs, Plans and Guides by their names. PDFs are listed but not previewed.

## Git

With git, the Info tab shows the branch, remote, commit count and uncommitted files, and the home page the date of the last commit. Credentials in a remote address are removed before it is shown.

Detection runs once while the app is running. Restart it after adding a new technology or icon.
