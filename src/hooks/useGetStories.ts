import { useEffect, useMemo, useState } from "react"

export interface StoryDetail {
    id: number,
    title: string
}



export const useGetStories = (pageSize = 20) => {
    const [codes, setCodes] = useState<number[]>([])
    const [page, setPage] = useState<number>(0)
    const [stories, setStories] = useState<StoryDetail[]>([])
    const [loading, setLoading] = useState<boolean>(false)

    useEffect(() => {
        async function init() {
            try{
                const response = await fetch(`https://hacker-news.firebaseio.com/v0/topstories.json`)
                const list = await response.json()
                setCodes(list)
                console.log(list.length)
            } catch(e) {
                console.error(`ERR: fetching stories`, e)
                setCodes([])    
            }
        }

        init()
    }, [])

    const pageIds = useMemo(() => {
        const start = page * pageSize
        return codes.slice(start, start + pageSize)
    },[codes, page, pageSize])

    useEffect(() => {
        if (pageIds.length === 0) return;

        let cancelled = false;
        setLoading(true)

        async function get() {
            try {
                const response = await Promise.all(pageIds.map(pageId => fetch(`https://hacker-news.firebaseio.com/v0/item/${pageId}.json`)));
                const details = await Promise.all(response.map(res => res.json()));
                if(!cancelled) setStories(details)
            } catch (e) {
                console.error(`ERR: fetching details`, e)  
                if (!cancelled) setStories([])
            } finally {
                setLoading(false)
            }
        }
        get()

        return () => {
            cancelled = true
        }
    }, [pageIds])

    const hasNext = (page + 1) * pageSize < codes.length

    return {
        stories, 
        loading, 
        page,
        pageSize,
        next: () => hasNext && setPage(p => p + 1),
        prev: () => setPage(p => Math.max(0, p - 1)),
        setPage,
        hasNext,
        total: codes.length
    }
    
}