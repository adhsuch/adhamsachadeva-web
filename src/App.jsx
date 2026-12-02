import { Layout, LayoutHeader } from '@astryxdesign/core/Layout'
import { TopNav, TopNavItem } from '@astryxdesign/core/TopNav'
import { VStack } from '@astryxdesign/core/VStack'
import { HStack } from '@astryxdesign/core/HStack'
import { Heading } from '@astryxdesign/core/Heading'
import { Text } from '@astryxdesign/core/Text'
import { Link } from '@astryxdesign/core/Link'
import { Button } from '@astryxdesign/core/Button'
import { Avatar } from '@astryxdesign/core/Avatar'
import { Token } from '@astryxdesign/core/Token'
import { Divider } from '@astryxdesign/core/Divider'
import { List } from '@astryxdesign/core/List'
import { ListItem } from '@astryxdesign/core/List'
import { profile, cv, about, skills, education, projects, organizations, contacts } from './data.js'

const email = contacts.find((c) => c.label === 'Email')
const github = contacts.find((c) => c.label === 'GitHub')

function Nav() {
  return (
    <TopNav
      label="Main"
      heading={<Link href="#top" color="primary" weight="semibold">{profile.nickname}</Link>}
      endContent={
        <HStack gap={1}>
          <TopNavItem label="Projects" href="#projects" />
          <TopNavItem label="Experience" href="#experience" />
          <TopNavItem label="Contact" href="#contact" />
        </HStack>
      }
    />
  )
}

function Intro() {
  return (
    <VStack gap={5} paddingBlockStart={10}>
      <Avatar src={profile.photo} name={profile.name} size={96} tooltip={false} />
      <VStack gap={2}>
        <Heading level={1} id="top" textWrap="balance">{profile.name}</Heading>
        <Text type="large" color="secondary">{profile.detail}</Text>
      </VStack>
      <VStack gap={3}>
        {about.map((p) => (
          <Text key={p} as="p" display="block" type="large" textWrap="pretty">{p}</Text>
        ))}
      </VStack>
      <HStack gap={2} wrap="wrap" align="center">
        <Button label="Email me" variant="primary" href={email.href} />
        <Button label="GitHub" href={github.href} target="_blank" rel="noreferrer" />
        <Link href={cv} download isStandalone>Download CV (PDF)</Link>
      </HStack>
    </VStack>
  )
}

function Block({ id, title, children }) {
  return (
    <VStack as="section" gap={3}>
      <Divider />
      <Heading level={2} id={id}>{title}</Heading>
      {children}
    </VStack>
  )
}

function Projects() {
  return (
    <Block id="projects" title="Projects">
      <List hasDividers edge="flush" density="spacious">
        {projects.map((p) => (
          <ListItem
            key={p.name}
            align="start"
            label={
              p.link ? (
                <Link href={p.link} isExternalLink weight="semibold">{p.name}</Link>
              ) : (
                <Text weight="semibold">{p.name}</Text>
              )
            }
            description={
              <VStack gap={2} paddingBlockStart={1}>
                <Text color="secondary" textWrap="pretty">{p.description}</Text>
                <HStack gap={1} wrap="wrap">
                  {p.tags.map((t) => <Token key={t} label={t} size="sm" />)}
                </HStack>
              </VStack>
            }
          />
        ))}
      </List>
    </Block>
  )
}

function Experience() {
  return (
    <Block id="experience" title="Experience">
      <List hasDividers edge="flush" density="spacious">
        {organizations.map((o) => (
          <ListItem
            key={o.role + o.org}
            align="start"
            label={<Text weight="semibold">{o.role}, {o.org}</Text>}
            description={<Text color="secondary" textWrap="pretty">{o.desc}</Text>}
            endContent={<Text type="supporting" hasTabularNumbers>{o.period}</Text>}
          />
        ))}
      </List>
    </Block>
  )
}

function Education() {
  return (
    <Block id="education" title="Education">
      <List edge="flush" density="compact">
        {education.map((e) => (
          <ListItem
            key={e.school}
            label={<Text weight={e.current ? 'semibold' : 'normal'}>{e.school}</Text>}
            description={<Text type="supporting" color="secondary">{e.detail}</Text>}
            endContent={e.period && <Text type="supporting">{e.period}</Text>}
          />
        ))}
      </List>
    </Block>
  )
}

function Skills() {
  return (
    <Block id="skills" title="Skills">
      <List edge="flush" density="compact">
        {skills.map((s) => (
          <ListItem
            key={s.category}
            align="start"
            label={<Text weight="semibold">{s.category}</Text>}
            description={<Text color="secondary">{s.items.join(', ')}</Text>}
          />
        ))}
      </List>
    </Block>
  )
}

function Contact() {
  return (
    <Block id="contact" title="Contact">
      <Text color="secondary" textWrap="pretty">
        Email is the fastest way to reach me. I am open to internships and project collaboration.
      </Text>
      <List hasDividers edge="flush">
        {contacts.map((c) => (
          <ListItem
            key={c.label}
            label={c.label}
            endContent={
              <Link href={c.href} isExternalLink={c.href.startsWith('http')}>{c.value}</Link>
            }
          />
        ))}
      </List>
    </Block>
  )
}

export default function App() {
  return (
    <Layout
      height="auto"
      contentWidth={720}
      padding={4}
      header={<LayoutHeader padding={0}><Nav /></LayoutHeader>}
      content={
        <VStack as="main" gap={10} paddingBlockEnd={10} paddingInline={2}>
          <Intro />
          <Projects />
          <Experience />
          <Education />
          <Skills />
          <Contact />
          <Text type="supporting" color="secondary">
            © {new Date().getFullYear()} {profile.name}
          </Text>
        </VStack>
      }
    />
  )
}
