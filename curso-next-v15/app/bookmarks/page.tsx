"use client"
import { useQuery } from "@tanstack/react-query"
import { Heading, Text } from "@chakra-ui/react"

import { Bookmark } from "@/components/bookmark"
import { BookmarkType } from "./schema"
// import { BookmarkType } from "./schema"
// import { orm } from "./db"

export default function Bookmarks() {
  // const [bookmarks, setBookmarks] = useState<BookmarkType[]>([])

  const { data: bookmarks, status } = useQuery({
    queryKey: ["bookmarks"],
    queryFn: async () => {
      return fetch("/bookmarks/api")
        .then((response) => {
          return response.json()
        })
        .then((data) => {
          return data as BookmarkType[]
        })
    },
  })

  // useEffect(() => {
  //   fetch("/bookmarks/api")
  //     .then((response) => {
  //       return response.json()
  //     })
  //     .then((data) => {
  //       setBookmarks(data)
  //     })
  // }, [])
  // const bookmarksResponse = await fetch("http://localhost:3000/bookmarks/api")
  // const bookmarks = (await bookmarksResponse.json()) as { data: BookmarkType[] }
  // const bookmarks = await orm.query.bookmarks.findMany({
  //     limit: 10,
  //     with: {
  //       author: true,
  //     },
  //   })

  return (
    <main className="mt-12">
      <header className="">
        <Heading size="lg" className="mb-1">
          Marcadores
        </Heading>
        <Text>
          Estrategías de consumo de datos desde el servidor y el cliente
        </Text>
      </header>

      <ul className="text-lg mt-10">
        {bookmarks?.map((bookmark) => (
          <li className="border-b-2 py-4 px-6 my-2" key={bookmark.id}>
            <Bookmark {...bookmark} />
            {/* <div className="my-1 text-gray-600 text-xs ml-7">
              Creado por {bookmark.author?.name || "Anónimo"}
            </div> */}
          </li>
        ))}
      </ul>
    </main>
  )
}
