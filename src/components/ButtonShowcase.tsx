import { Button } from "@/components/ui/button";
import { Heart, Mail, Download, Trash2, Plus, Settings } from "lucide-react";

export default function ButtonShowcase() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-foreground">
            Button Showcase
          </h1>
          <p className="text-muted-foreground">
            Explore all button variants, sizes, and states
          </p>
        </div>

        {/* Variants Section */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold mb-2">Variants</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Different button styles for various use cases
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button variant="default">Default</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
          </div>
        </section>

        {/* Sizes Section */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold mb-2">Sizes</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Buttons in different sizes
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button size="sm">Small</Button>
            <Button size="default">Default</Button>
            <Button size="lg">Large</Button>
          </div>
        </section>

        {/* With Icons Section */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold mb-2">With Icons</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Buttons with icon combinations
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button>
              <Mail className="mr-2 h-4 w-4" />
              Email
            </Button>
            <Button variant="secondary">
              <Download className="mr-2 h-4 w-4" />
              Download
            </Button>
            <Button variant="destructive">
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </Button>
            <Button variant={"destructive"}>
              <Plus className="mr-2 h-4 w-4" />
              Add New
            </Button>
          </div>
        </section>

        {/* Icon Only Section */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold mb-2">Icon Only</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Square buttons with icons
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button size="icon" variant="default">
              <Heart className="h-4 w-4" />
            </Button>
            <Button size="icon" variant="secondary">
              <Settings className="h-4 w-4" />
            </Button>
            <Button size="icon" variant="outline">
              <Plus className="h-4 w-4" />
            </Button>
            <Button size="icon" variant="ghost">
              <Mail className="h-4 w-4" />
            </Button>
            <Button size="icon" variant="destructive">
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </section>

        {/* States Section */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold mb-2">States</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Different button states
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button>Normal</Button>
            <Button disabled>Disabled</Button>
          </div>
        </section>

        {/* Loading State Section */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold mb-2">Loading State</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Buttons with loading indicators
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button disabled>
              <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
              Loading...
            </Button>
            <Button variant="secondary" disabled>
              <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
              Processing
            </Button>
          </div>
        </section>

        {/* Full Width Section */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold mb-2">Full Width</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Buttons that span the full width
            </p>
          </div>
          <div className="space-y-3 max-w-md">
            <Button className="w-full">Full Width Default</Button>
            <Button className="w-full" variant="outline">
              Full Width Outline
            </Button>
            <Button className="w-full" variant="secondary">
              Full Width Secondary
            </Button>
          </div>
        </section>

        {/* Grouped Buttons Section */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold mb-2">Button Groups</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Buttons grouped together
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">Left</Button>
            <Button variant="outline">Center</Button>
            <Button variant="outline">Right</Button>
          </div>
        </section>
      </div>
    </div>
  );
}
