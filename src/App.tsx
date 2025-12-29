import './App.css'
import { useGetStories, type StoryDetail } from './hooks/useGetStories'

function App() {
  const {stories, loading, next, prev, page, hasNext } = useGetStories()

  return (
    <>
      {loading  && <p>Loading ...</p>}
      {stories.length > 0 && stories.map((story: StoryDetail) => <div key={story.id}>{story.title}</div>)}
      <button onClick={prev} disabled={page === 0}>Prev</button>
      <button onClick={next} disabled={!hasNext}>Next</button>
    </>
  )
}

export default App
