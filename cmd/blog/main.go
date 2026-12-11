package main

import (
	"os"

	steps "github.com/kvizdos/easyblog-steps"
	"github.com/kvizdos/easyblog/entrypoint"
	"github.com/yuin/goldmark"
	"go.abhg.dev/goldmark/mermaid"
)

func main() {
	if err := os.WriteFile("assets/steps.css", []byte(steps.CSS), 0644); err != nil {
		panic(err)
	}
	if err := os.WriteFile("assets/steps.js", []byte(steps.JavaScript), 0644); err != nil {
		panic(err)
	}

	entrypoint.Start(entrypoint.EasyblogOpts{
		MarkdownExtensions: func() []goldmark.Extender {
			return []goldmark.Extender{
				&mermaid.Extender{
					RenderMode: mermaid.RenderModeClient,
				},
				steps.New(),
			}
		},
	})
}
