import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { Bold, Italic, Underline, Link as LinkIcon, List, ListOrdered, Heading, Undo, Redo, Save } from "lucide-react"

function AdminGuard({ children }: { children: React.ReactNode }) {
  "use client"
  const { user, isAuthenticated, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (isLoading) return
    if (!isAuthenticated) {
      router.replace("/auth/login")
      return
    }
    const role = (user as any)?.userType ?? (user as any)?.user_type
    if (role !== "admin") {
      router.replace("/dashboard")
    }
  }, [isAuthenticated, isLoading, router, user])

  if (!isAuthenticated || !user) return null
  return <>{children}</>
}

function ToolbarButton({
  onClick,
  children,
  title,
}: {
  onClick: () => void
  children: React.ReactNode
  title: string
}) {
  "use client"
  return (
    <Button
      variant="outline"
      className="border-gray-700 bg-dark-700 hover:bg-dark-600"
      type="button"
      onClick={onClick}
      title={title}
    >
      {children}
    </Button>
  )
}

function Editor() {
  "use client"
  const editorRef = useRef<HTMLDivElement>(null)
  const [title, setTitle] = useState("")
  const [metaDescription, setMetaDescription] = useState("")
  const [mode, setMode] = useState<"blog" | "page">("blog")
  const [saving, setSaving] = useState(false)

  const exec = (cmd: string, value?: string) => {
    document.execCommand(cmd, false, value ?? undefined)
  }

  const handleCreateLink = () => {
    const url = prompt("Informe a URL do link:")
    if (url) exec("createLink", url)
  }

  const handleFormatBlock = (block: "h1" | "h2" | "h3" | "p") => {
    exec("formatBlock", block)
  }

  const handleSave = async () => {
    if (!editorRef.current) return
    const contentHtml = editorRef.current.innerHTML
    setSaving(true)
    try {
      const demoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "true"
      if (mode === "blog") {
        if (demoMode) {
          try {
            const raw = window.localStorage.getItem("wysiwyg:blog:posts")
            const posts = raw ? JSON.parse(raw) : []
            posts.push({
              id: Date.now(),
              title,
              content_html: contentHtml,
              meta_description: metaDescription,
              created_at: new Date().toISOString(),
            })
            window.localStorage.setItem("wysiwyg:blog:posts", JSON.stringify(posts))
            alert("Post do blog salvo (demo)")
          } catch (e) {
            alert("Falha ao salvar post no modo demo")
          }
        } else {
          const res = await fetch("/api/posts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              title,
              content_html: contentHtml,
              meta_description: metaDescription,
              category: "blog",
              status: "published",
            }),
          })
          if (!res.ok) throw new Error("Falha ao salvar post")
          alert("Post do blog salvo com sucesso")
        }
      } else {
        if (demoMode) {
          try {
            const payload = {
              title,
              meta_description: metaDescription,
              content_html: contentHtml,
              updated_at: new Date().toISOString(),
            }
            window.localStorage.setItem("wysiwyg:page:hero", JSON.stringify(payload))
            alert("Página/hero publicada (demo)")
          } catch {
            alert("Falha ao salvar página no modo demo")
          }
        } else {
          alert("Conteúdo de página salvo (stub). Integração com tabela 'pages' recomendada.")
        }
      }
    } catch (err: any) {
      alert(err.message || "Erro ao salvar conteúdo")
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label className="text-white">Título</Label>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Título do conteúdo"
            className="bg-dark-800 border-gray-700 text-white"
          />
        </div>
        <div>
          <Label className="text-white">Modo</Label>
          <select
            className="w-full p-3 bg-dark-800 border border-gray-700 rounded-lg text-white"
            value={mode}
            onChange={(e) => setMode(e.target.value as "blog" | "page")}
          >
            <option value="blog">Blog</option>
            <option value="page">Página</option>
          </select>
        </div>
      </div>

      <div>
        <Label className="text-white">Meta Description (SEO)</Label>
        <Input
          value={metaDescription}
          onChange={(e) => setMetaDescription(e.target.value)}
          placeholder="Descrição para SEO (até ~160 caracteres)"
          className="bg-dark-800 border-gray-700 text-white"
        />
      </div>

      <div className="flex flex-wrap gap-2 p-3 bg-dark-800 border border-gray-700 rounded-lg">
        <ToolbarButton onClick={() => exec("bold")} title="Negrito">
          <Bold className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton onClick={() => exec("italic")} title="Itálico">
          <Italic className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton onClick={() => exec("underline")} title="Sublinhado">
          <Underline className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton onClick={() => handleFormatBlock("h1")} title="Título H1">
          <Heading className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton onClick={() => exec("insertUnorderedList")} title="Lista">
          <List className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton onClick={() => exec("insertOrderedList")} title="Lista Ordenada">
          <ListOrdered className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton onClick={handleCreateLink} title="Link">
          <LinkIcon className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton onClick={() => exec("undo")} title="Desfazer">
          <Undo className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton onClick={() => exec("redo")} title="Refazer">
          <Redo className="h-4 w-4" />
        </ToolbarButton>
        <Button
          className="ml-auto bg-primary-600 hover:bg-primary-700"
          type="button"
          onClick={handleSave}
          disabled={saving}
        >
          <Save className="h-4 w-4 mr-2" />
          {saving ? "Salvando..." : "Salvar"}
        </Button>
      </div>

      <div
        ref={editorRef}
        contentEditable
        className="min-h-[300px] p-4 bg-dark-900 border border-gray-700 rounded-lg text-white focus:outline-none"
        suppressContentEditableWarning
      >
        Comece a escrever aqui...
      </div>

      <Card className="bg-dark-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-white">Preview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="prose prose-invert max-w-none">
            <div dangerouslySetInnerHTML={{ __html: editorRef.current?.innerHTML || "" }} />
            <div className="mt-4 text-xs text-gray-500">
              Conteúdo salvo em modo demo vai para as chaves:
              <br />
              - wysiwyg:blog:posts
              <br />
              - wysiwyg:page:hero
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default function AdminWysiwygEditorPage() {
  return (
    <div className="min-h-screen bg-dark-950">
      <Header />
      <AdminGuard>
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">WYSIWYG Editor</h1>
              <p className="text-gray-400">Edite conteúdos das páginas, SEO e blog</p>
            </div>
            <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">Admin</Badge>
          </div>

          <Tabs defaultValue="editor" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 bg-dark-800 border-gray-700">
              <TabsTrigger value="editor">Editor</TabsTrigger>
              <TabsTrigger value="seo">SEO</TabsTrigger>
              <TabsTrigger value="blog">Blog</TabsTrigger>
            </TabsList>

            <TabsContent value="editor">
              <Editor />
            </TabsContent>

            <TabsContent value="seo">
              <Card className="bg-dark-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">Configurações Globais de SEO</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-white">Título do Site</Label>
                    <Input className="bg-dark-800 border-gray-700 text-white" placeholder="SpicyModels" />
                  </div>
                  <div>
                    <Label className="text-white">Meta Description Padrão</Label>
                    <Input
                      className="bg-dark-800 border-gray-700 text-white"
                      placeholder="Plataforma premium para entretenimento adulto"
                    />
                  </div>
                  <Button className="bg-primary-600 hover:bg-primary-700">Salvar SEO</Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="blog">
              <Card className="bg-dark-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">Publicar Post Rápido</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-400">
                    Use o Editor para criar posts. Esta seção é um atalho para salvar no endpoint de posts.
                  </p>
                  <Button className="bg-primary-600 hover:bg-primary-700" onClick={() => alert("Use a aba Editor.")}>
                    Ir para Editor
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </AdminGuard>
      <Footer />
    </div>
  )
}
