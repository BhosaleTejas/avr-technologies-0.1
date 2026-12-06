import PageHeader from '../components/PageHeader'
import Button from '../components/Button'
import useTitle from '../useTitle'

export default function NotFound() {
  useTitle('Page not found')
  return (
    <>
      <PageHeader title="Page not found" text="The page you are looking for does not exist or has moved." />
      <section className="section"><div className="container-x"><Button to="/">Back to home</Button></div></section>
    </>
  )
}
