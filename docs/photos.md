# Photo checklist

Drop each file into `public/photos/` with the exact name below. Until a file
exists, its slot shows as a dashed "Photo needed" frame in `bun dev` and is left
out of the production build, so the live site never shows a gap.

JPEG or WebP, landscape (3:2 or 16:9), around 1600px wide. Shrink big phone
photos first, e.g. `cwebp -q 80 -resize 1600 0 in.jpg -o out.webp` (then use
the `.webp` name in the content file).

| File                           | What                                                                                                                                              | Shown on                         |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| ✅ `me.jpg`                    | A portrait of you, square crop, face centred                                                                                                      | Homepage, next to the intro      |
| ✅ `talk-bolivia.jpg`          | Livestream of your remote talk at AWS Student Community Day Cochabamba (attendee tiles blurred); `talk-bolivia-lineup.jpg` is the speaker line-up | Talk page                        |
| `devfest-ibadan-session.jpg`   | You running the PipeCD workshop at Pre-DevFest Ibadan                                                                                             | Workshop page                    |
| `devfest-ibadan-attendees.jpg` | Attendees at laptops during the exercises                                                                                                         | Workshop page                    |
| `pipecd-maintainers.jpg`       | A PipeCD community or maintainers call screenshot                                                                                                 | Experience → PipeCD              |
| ✅ `pipecd-istio-pipeline.png` | PipeCD console: Istio pipeline, all 7 stages green (from your PipeCD blog post)                                                                   | PipeCD multi-cluster plugin page |

Photos of other people: ask before posting. Photos taken by an event's or a
company's photographer: ask them, or credit them in the caption.

Also in place: `pipecd-canary-pipeline.png` and `pipecd-kubectl-both-clusters.png`
(from the PipeCD blog post), and logos for Swype, Awake and NitHub in `public/logos/`
(NitHub's is their white logo on their own navy, from nithub.unilag.edu.ng).
Other companies can get a logo too: add `logo: "/logos/<name>.png"` to their
experience file.

## Adding more

- In a project or open-source write-up:
  `<Figure src="/photos/x.jpg" alt="what it shows" caption="optional" />`
- Under a role: add to `photos:` in `content/experience/<role>.mdx`.
- A side note in the margin: `<Note>text</Note>`.
- Headline numbers: `stats:` (value + label) in the project's frontmatter.
